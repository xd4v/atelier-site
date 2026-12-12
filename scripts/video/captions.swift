// The loop's captions, as Gifox shows keys: one band under the window, on the page's night, the
// keys in a chip as the site's `Keys` draws one (a hairline on the chip's border, the app's radius)
// and what they do beside it, in JetBrains Mono, the app's own files. One PNG per caption, and an
// empty band; cut.py lays them under the picture at the script's times.
//
//     swift captions.swift <captions.json> <out folder>
//     captions.json: {"width": 1920, "height": 120, "scale": 1.5, "font": "<ttf>",
//                     "captions": [{"keys": "⇧⌘U", "words": "jump to ...", "file": "1.png"}]}

import AppKit
import CoreText
import Foundation

struct Spec: Decodable {
    struct Caption: Decodable {
        let keys: String
        let words: String
        let file: String
    }
    let width: Int
    let height: Int
    let scale: Double  // video pixels per CSS pixel of the site's tokens
    let font: String
    let captions: [Caption]
}

func color(_ hex: UInt32) -> CGColor {
    CGColor(
        srgbRed: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255,
        blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
}

// src/styles/tokens.css
let night = color(0x0E0F13)
let text = color(0xE6E6EA)
let secondary = color(0x8B8D98)
let border = color(0x2A2B32)

let arguments = CommandLine.arguments
let spec = try! JSONDecoder().decode(Spec.self, from: FileManager.default.contents(atPath: arguments[1])!)
let out = URL(fileURLWithPath: arguments[2])
CTFontManagerRegisterFontsForURL(URL(fileURLWithPath: spec.font) as CFURL, .process, nil)
let descriptors = CTFontManagerCreateFontDescriptorsFromURL(URL(fileURLWithPath: spec.font) as CFURL) as! [CTFontDescriptor]

// The caption a size up from the app's meta (12 px), so it reads at the page's width.
let size = 15 * spec.scale
let font = CTFontCreateWithFontDescriptor(descriptors[0], size, nil)

func line(_ string: String, _ colour: CGColor) -> CTLine {
    let attributes: [NSAttributedString.Key: Any] = [
        NSAttributedString.Key(kCTFontAttributeName as String): font,
        NSAttributedString.Key(kCTForegroundColorAttributeName as String): colour,
    ]
    return CTLineCreateWithAttributedString(NSAttributedString(string: string, attributes: attributes))
}

func width(_ line: CTLine) -> Double {
    CTLineGetTypographicBounds(line, nil, nil, nil)
}

func band(_ draw: (CGContext) -> Void) -> CGContext {
    let context = CGContext(
        data: nil, width: spec.width, height: spec.height, bitsPerComponent: 8, bytesPerRow: 0,
        space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    context.setFillColor(night)
    context.fill(CGRect(x: 0, y: 0, width: spec.width, height: spec.height))
    context.setShouldSmoothFonts(false)
    draw(context)
    return context
}

func save(_ context: CGContext, _ name: String) {
    let image = context.makeImage()!
    let rep = NSBitmapImageRep(cgImage: image)
    try! rep.representation(using: .png, properties: [:])!.write(to: out.appendingPathComponent(name))
}

try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)
save(band { _ in }, "none.png")
for caption in spec.captions {
    save(
        band { context in
            let keys = line(caption.keys, text)
            let words = line(caption.words, secondary)
            // The chip: the key hint's height and padding (KEY_HINT_HEIGHT 18, KEY_HINT_PAD_X 5),
            // grown with the type.
            let pad = 5 * spec.scale * 1.25
            let chipHeight = 18 * spec.scale * 1.25
            let chipWidth = width(keys) + 2 * pad
            let gap = 12 * spec.scale
            let total = chipWidth + gap + width(words)
            let x = (Double(spec.width) - total) / 2
            let middle = Double(spec.height) / 2
            let chip = CGRect(x: x, y: middle - chipHeight / 2, width: chipWidth, height: chipHeight)
            let hairline = max(1, spec.scale.rounded())
            context.setStrokeColor(border)
            context.setLineWidth(hairline)
            let radius = 4 * spec.scale
            context.addPath(CGPath(roundedRect: chip.insetBy(dx: hairline / 2, dy: hairline / 2), cornerWidth: radius, cornerHeight: radius, transform: nil))
            context.strokePath()
            // On the line's middle: half the x-height under the middle.
            let baseline = middle - CTFontGetXHeight(font) / 2
            context.textPosition = CGPoint(x: x + pad, y: baseline)
            CTLineDraw(keys, context)
            context.textPosition = CGPoint(x: x + chipWidth + gap, y: baseline)
            CTLineDraw(words, context)
        }, caption.file)
}
print("captions in \(out.path)")
