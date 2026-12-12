// OyezTake: plays a take's plan against a running app (scripts/video/take.py writes it): the app's
// window placed, a plain ground behind it, its region recorded at the screen's own pixels without
// the pointer, and keys pressed on the plan's beats, as a person would. An app of its own, opened
// with `open`, so macOS asks once for its own Screen Recording and Accessibility, never oyez's.
//
//     open -W OyezTake.app --args <plan.json>

import AVFoundation
import AppKit
import ApplicationServices
import CoreMedia
import ScreenCaptureKit

struct Plan: Decodable {
    struct Action: Decodable {
        let at: Double  // seconds since the epoch
        let `do`: String  // key, type, mouse
        let keys: String?  // `cmd+shift+u`, `return`, `alt+right`
        let text: String?
        let x: Double?
        let y: Double?
    }
    let pid: Int32
    let size: [Double]  // the window, in points
    let backdrop: [Double]  // its ground, RGB 0 to 1
    let out: String  // the recording, a .mov
    let start: Double  // seconds since the epoch
    let end: Double
    let log: String
    let actions: [Action]
}

var logLines: [String] = []
var logPath = "/tmp/oyez-take.log"
func log(_ line: String) {
    logLines.append(String(format: "%.3f ", Date().timeIntervalSince1970) + line)
    try? logLines.joined(separator: "\n").appending("\n").write(toFile: logPath, atomically: true, encoding: .utf8)
}

// ---- keys -----------------------------------------------------------------------------------

let keyCodes: [String: CGKeyCode] = [
    "a": 0, "s": 1, "d": 2, "f": 3, "h": 4, "g": 5, "z": 6, "x": 7, "c": 8, "v": 9, "b": 11, "q": 12,
    "w": 13, "e": 14, "r": 15, "y": 16, "t": 17, "1": 18, "2": 19, "3": 20, "4": 21, "6": 22, "5": 23,
    "9": 25, "7": 26, "8": 28, "0": 29, "]": 30, "o": 31, "u": 32, "[": 33, "i": 34, "p": 35,
    "return": 36, "l": 37, "j": 38, "k": 40, "n": 45, "m": 46, "tab": 48, "space": 49, " ": 49,
    "escape": 53, "left": 123, "right": 124, "down": 125, "up": 126,
]

func press(_ combo: String) {
    var flags: CGEventFlags = []
    var key: CGKeyCode?
    for part in combo.lowercased().split(separator: "+").map(String.init) {
        switch part {
        case "cmd": flags.insert(.maskCommand)
        case "shift": flags.insert(.maskShift)
        case "alt": flags.insert(.maskAlternate)
        case "ctrl": flags.insert(.maskControl)
        default: key = keyCodes[part]
        }
    }
    guard let key else { return log("no key in \(combo)") }
    if [123, 124, 125, 126].contains(key) { flags.insert(.maskSecondaryFn); flags.insert(.maskNumericPad) }
    let source = CGEventSource(stateID: .hidSystemState)
    let down = CGEvent(keyboardEventSource: source, virtualKey: key, keyDown: true)
    let up = CGEvent(keyboardEventSource: source, virtualKey: key, keyDown: false)
    down?.flags = flags
    up?.flags = flags
    down?.post(tap: .cghidEventTap)
    usleep(30_000)
    up?.post(tap: .cghidEventTap)
}

func type(_ text: String) {
    for character in text {
        press(String(character))
        usleep(110_000)
    }
}

func point(_ x: Double, _ y: Double) {
    let at = CGPoint(x: x, y: y)
    CGWarpMouseCursorPosition(at)
    CGEvent(mouseEventSource: nil, mouseType: .mouseMoved, mouseCursorPosition: at, mouseButton: .left)?
        .post(tap: .cghidEventTap)
}

// ---- the window -------------------------------------------------------------------------------

func place(pid: pid_t, frame: CGRect) -> Bool {
    let app = AXUIElementCreateApplication(pid)
    var windows: CFTypeRef?
    guard AXUIElementCopyAttributeValue(app, kAXWindowsAttribute as CFString, &windows) == .success,
        let window = (windows as? [AXUIElement])?.first
    else { return false }
    var origin = frame.origin
    var size = frame.size
    let position = AXValueCreate(.cgPoint, &origin)!
    let dimensions = AXValueCreate(.cgSize, &size)!
    AXUIElementSetAttributeValue(window, kAXSizeAttribute as CFString, dimensions)
    AXUIElementSetAttributeValue(window, kAXPositionAttribute as CFString, position)
    AXUIElementSetAttributeValue(window, kAXSizeAttribute as CFString, dimensions)
    return true
}

// ---- the recording --------------------------------------------------------------------------

final class Recorder: NSObject, SCStreamOutput {
    let writer: AVAssetWriter
    let input: AVAssetWriterInput
    var started = false
    var frames = 0

    init(out: URL, width: Int, height: Int) throws {
        try? FileManager.default.removeItem(at: out)
        writer = try AVAssetWriter(outputURL: out, fileType: .mov)
        input = AVAssetWriterInput(
            mediaType: .video,
            outputSettings: [AVVideoCodecKey: AVVideoCodecType.proRes422, AVVideoWidthKey: width, AVVideoHeightKey: height])
        input.expectsMediaDataInRealTime = true
        writer.add(input)
    }

    func stream(_ stream: SCStream, didOutputSampleBuffer buffer: CMSampleBuffer, of type: SCStreamOutputType) {
        guard type == .screen, buffer.isValid,
            let attachments = CMSampleBufferGetSampleAttachmentsArray(buffer, createIfNecessary: false) as? [[SCStreamFrameInfo: Any]],
            let raw = attachments.first?[.status] as? Int, SCFrameStatus(rawValue: raw) == .complete
        else { return }
        let pts = CMSampleBufferGetPresentationTimeStamp(buffer)
        if !started {
            writer.startWriting()
            writer.startSession(atSourceTime: pts)
            started = true
            // When the first frame was on screen, in the plan's clock.
            let epoch = Date().timeIntervalSince1970 - (CACurrentMediaTime() - pts.seconds)
            log(String(format: "first frame %.3f", epoch))
        }
        if input.isReadyForMoreMediaData {
            input.append(buffer)
            frames += 1
        }
    }
}

func sleep(until epoch: Double) async {
    let left = epoch - Date().timeIntervalSince1970
    if left > 0 { try? await Task.sleep(nanoseconds: UInt64(left * 1_000_000_000)) }
}

@MainActor
func run(_ plan: Plan) async {
    logPath = plan.log
    log("plan read: pid \(plan.pid)")
    let trusted = AXIsProcessTrustedWithOptions([kAXTrustedCheckOptionPrompt.takeUnretainedValue(): true] as CFDictionary)
    if !trusted {
        log("needs Accessibility")
        return
    }
    let content: SCShareableContent
    do {
        content = try await SCShareableContent.excludingDesktopWindows(false, onScreenWindowsOnly: true)
    } catch {
        log("needs Screen Recording: \(error.localizedDescription)")
        return
    }
    guard let screen = NSScreen.main, let display = content.displays.first(where: { $0.displayID == CGMainDisplayID() })
    else { return log("no main display") }
    // No app: only the permissions were asked for.
    if plan.pid == 0 { return log("permissions ok") }

    // The window at the screen's top right, under the menu bar, where macOS shows its banners.
    let menuBar = screen.frame.maxY - screen.visibleFrame.maxY
    let frame = CGRect(x: screen.frame.width - plan.size[0], y: menuBar, width: plan.size[0], height: plan.size[1])
    point(40, screen.frame.height - 40)

    // A plain ground behind it, over everything else.
    let ground = NSWindow(contentRect: screen.frame, styleMask: .borderless, backing: .buffered, defer: false)
    ground.backgroundColor = NSColor(red: plan.backdrop[0], green: plan.backdrop[1], blue: plan.backdrop[2], alpha: 1)
    ground.isOpaque = true
    ground.level = .normal
    ground.collectionBehavior = [.canJoinAllSpaces, .stationary]
    NSApp.activate(ignoringOtherApps: true)
    ground.orderFrontRegardless()

    guard let target = NSRunningApplication(processIdentifier: plan.pid) else { return log("no app \(plan.pid)") }
    target.activate()
    try? await Task.sleep(nanoseconds: 400_000_000)
    if !place(pid: plan.pid, frame: frame) { return log("cannot place the window") }
    log("window at \(frame)")
    target.activate()

    let scale = screen.backingScaleFactor
    let configuration = SCStreamConfiguration()
    configuration.sourceRect = frame
    configuration.width = Int(frame.width * scale)
    configuration.height = Int(frame.height * scale)
    configuration.minimumFrameInterval = CMTime(value: 1, timescale: 60)
    configuration.showsCursor = false
    configuration.pixelFormat = kCVPixelFormatType_32BGRA
    configuration.colorSpaceName = CGColorSpace.sRGB
    configuration.queueDepth = 8
    let filter = SCContentFilter(display: display, excludingWindows: [])
    let recorder: Recorder
    do {
        recorder = try Recorder(out: URL(fileURLWithPath: plan.out), width: configuration.width, height: configuration.height)
    } catch {
        return log("cannot write \(plan.out): \(error)")
    }
    let stream = SCStream(filter: filter, configuration: configuration, delegate: nil)
    do {
        try stream.addStreamOutput(recorder, type: .screen, sampleHandlerQueue: DispatchQueue(label: "frames"))
        await sleep(until: plan.start)
        try await stream.startCapture()
        log("capturing \(configuration.width)x\(configuration.height)")
    } catch {
        return log("cannot capture: \(error.localizedDescription)")
    }

    for action in plan.actions {
        await sleep(until: action.at)
        switch action.do {
        case "key": press(action.keys ?? "")
        case "type": type(action.text ?? "")
        case "mouse": point(frame.minX + (action.x ?? 0), frame.minY + (action.y ?? 0))
        case "away": point(40, screen.frame.height - 40)
        default: break
        }
        log("\(action.do) \(action.keys ?? action.text ?? "")")
    }
    await sleep(until: plan.end)
    try? await stream.stopCapture()
    recorder.input.markAsFinished()
    await recorder.writer.finishWriting()
    log("done: \(recorder.frames) frames, \(recorder.writer.status.rawValue)")
}

let app = NSApplication.shared
app.setActivationPolicy(.accessory)
guard CommandLine.arguments.count > 1,
    let data = FileManager.default.contents(atPath: CommandLine.arguments[1]),
    let plan = try? JSONDecoder().decode(Plan.self, from: data)
else {
    FileHandle.standardError.write("usage: OyezTake <plan.json>\n".data(using: .utf8)!)
    exit(2)
}
Task { @MainActor in
    await run(plan)
    exit(0)
}
app.run()
