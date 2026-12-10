// The hero's board, live, as the mockup plays it (atelier-landing, David, 10 December 2026): three
// agents work; one turns blue, asking permission, and a macOS banner comes in; ⇧⌘U is pressed and
// it works again; a task lands in review on its own; then it starts over. The page draws its
// first moment on the server and its script plays the rest from here, so both draw the same
// markup.

type Column = "todo" | "ongoing" | "review" | "done";
type Dot = "idle" | "working" | "waiting";

const columns: Column[] = ["todo", "ongoing", "review", "done"];

const tasks: Record<string, { title: string; meta?: string }> = {
  m63: { title: "M6.3 Domain, landing page, brand assets", meta: "m6-3 · 10h ago" },
  m61: { title: "M6.1 Signing, notarization, DMG, Homebrew cask", meta: "m6-1 · 1d ago" },
  m62: { title: "M6.2 Auto-update", meta: "m6-2 · 1d ago" },
  m55: { title: "M5.5 Settings: shortcuts and theme", meta: "m5-5 · 2d ago" },
  m52: { title: "M5.2 Views and the filter query", meta: "m5-2 · 2d ago" },
  esc: { title: 'Replace "esc" in the new task sheet with a close button' },
  ren: { title: "Click the task name in the title bar to rename it" },
  drag: { title: "Drag tasks between columns" },
  m46: { title: "M4.6 From a branch to its task", meta: "m4-6 · +46 −9 · 2h ago" },
  m56: { title: "M5.6 Away from the window", meta: "m5-6 · +131 −20 · 3h ago" },
  d1: { title: "M4.2 Pull, push, sync states" },
  d2: { title: "M4.4 Code state, read only" },
  d3: { title: "M5.1 Go to (⌘P) and commands (⇧⌘P)" },
  d4: { title: "M1.7 Reopen a closed pane" },
  d5: { title: "M1.8 Tabs in panes" },
  d6: { title: "M1.9 The app's icon in the Dock" },
  d7: { title: "M2.7 The task menu" },
};

const done = ["d1", "d2", "d3", "d4", "d5", "d6", "d7"];
const todo = ["m63", "m61", "m62", "m55", "m52"];

export interface Step {
  /** When it happens, in milliseconds from the start of the loop. */
  at: number;
  columns?: Record<Column, string[]>;
  dots?: Record<string, Dot>;
  metas?: Record<string, string>;
  working?: number;
  waiting?: number;
  review?: number;
  /** A card that just changed, lit a moment. */
  flash?: string;
  /** The banner comes in (true) or goes (false). */
  banner?: boolean;
  /** ⇧⌘U is pressed. */
  key?: boolean;
  /** The loop starts over. */
  reset?: boolean;
}

export const steps: Step[] = [
  {
    at: 0,
    columns: { todo, ongoing: ["esc", "ren", "drag"], review: ["m46", "m56"], done },
    dots: { esc: "working", ren: "working", drag: "working" },
    metas: {
      esc: 'esc-close · <span class="w">testing</span> 16s',
      ren: 'rename · <span class="w">editing</span> 4s',
      drag: 'drag-cards · <span class="w">cargo check</span> 12m',
    },
    working: 3,
    waiting: 0,
    review: 2,
  },
  {
    at: 2600,
    dots: { drag: "waiting" },
    metas: {
      drag: 'drag-cards · <span class="q">permission</span>',
      esc: 'esc-close · <span class="w">testing</span> 19s',
      ren: 'rename · <span class="w">editing</span> 7s',
    },
    working: 2,
    waiting: 1,
    flash: "drag",
  },
  { at: 3200, banner: true },
  { at: 6200, key: true },
  {
    at: 6700,
    banner: false,
    dots: { drag: "working" },
    metas: { drag: 'drag-cards · <span class="w">cargo test</span> 0s' },
    working: 3,
    waiting: 0,
  },
  {
    at: 9400,
    columns: { todo, ongoing: ["ren", "drag"], review: ["esc", "m46", "m56"], done },
    dots: { esc: "idle" },
    metas: {
      esc: "esc-close · +12 −1 · now",
      ren: 'rename · <span class="w">editing</span> 13s',
      drag: 'drag-cards · <span class="w">cargo test</span> 3s',
    },
    working: 2,
    waiting: 0,
    review: 3,
    flash: "esc",
  },
  { at: 14500, reset: true },
];

export interface State {
  columns: Record<Column, string[]>;
  dots: Record<string, Dot>;
  metas: Record<string, string>;
  working: number;
  waiting: number;
  review: number;
}

/** The board as it stands after `step`, from `state`. */
export function apply(state: State, step: Step): State {
  return {
    columns: step.columns ? structuredClone(step.columns) : state.columns,
    dots: { ...state.dots, ...step.dots },
    metas: { ...state.metas, ...step.metas },
    working: step.working ?? state.working,
    waiting: step.waiting ?? state.waiting,
    review: step.review ?? state.review,
  };
}

/** The board at its first moment. */
export function first(): State {
  const empty: State = {
    columns: { todo: [], ongoing: [], review: [], done: [] },
    dots: {},
    metas: {},
    working: 0,
    waiting: 0,
    review: 0,
  };
  return apply(empty, steps[0] ?? { at: 0 });
}

function card(state: State, id: string): string {
  const task = tasks[id];
  if (!task) return "";
  const isDone = done.includes(id);
  const dot = isDone ? "done" : (state.dots[id] ?? "idle");
  const meta = isDone ? "" : (state.metas[id] ?? task.meta ?? "");
  return (
    `<div class="card${isDone ? " dn" : ""}" data-id="${id}"><i class="dot ${dot}"></i>` +
    `<span class="t">${task.title}</span>` +
    (meta ? `<span class="m">${meta}</span>` : "") +
    "</div>"
  );
}

/** The four columns. */
export function board(state: State): string {
  return columns
    .map((column) => {
      const list = state.columns[column];
      const count = column === "done" ? 35 : list.length;
      return (
        `<section><div class="ch">${column}<span>${count}</span></div>` +
        list.map((id) => card(state, id)).join("") +
        (column === "done" ? '<div class="more">28 more</div>' : "") +
        "</section>"
      );
    })
    .join("");
}

/** The status bar. */
export function status(state: State): string {
  const { working, waiting, review } = state;
  let line = `<span class="it"><i class="dot working"></i>${working} agent${working > 1 ? "s" : ""} working</span>`;
  if (waiting) {
    line += `<span class="sep">·</span><span class="it lk"><i class="dot waiting"></i>${waiting} waiting on you</span>`;
  }
  line += `<span class="sep">·</span><span class="lk">${review} to review</span>`;
  line += '<span class="r"><kbd class="key" id="kbd">⇧⌘U</kbd>&nbsp; next waiting</span>';
  return line;
}

/** The sidebar's dots for the board: one per live agent. */
export function sidebar(state: State): string {
  return ["esc", "ren", "drag"]
    .filter((id) => state.columns.ongoing.includes(id))
    .map((id) => state.dots[id] ?? "idle")
    .filter((dot) => dot !== "idle")
    .map((dot) => `<i class="dot ${dot}"></i>`)
    .join("");
}
