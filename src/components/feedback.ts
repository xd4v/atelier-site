// The comment tool, for review under `pnpm dev` only: press C, or the button at the bottom right,
// then click any element of the page and write what to change. Each note is kept by the dev server
// in feedback/comments.json (scripts/feedback.mjs), with where it was left (the section, a CSS
// path, the element's words), and shows on the page as a numbered pin. The agent answers on the
// note; a pin with an answer you have not replied to is drawn hollow. A pin opens its thread, where
// you answer back or Resolve it, which takes it away; a click anywhere else closes it. The page
// asks for the notes every few seconds, so an answer shows without a reload.
//
// A plain module, not a component's script, so the dev server can put it in a mockup as well as
// in the page (`/mockups/`, scripts/feedback.mjs): a mockup is a file of its own, not an Astro page.
import "../styles/feedback.css";

type Note = {
  id: string;
  at: string;
  page: string;
  section: string;
  selector: string;
  text: string;
  comment: string;
  replies?: { by: "you" | "agent"; at: string; text: string }[];
};

const api = "/__feedback";
const toggle = document.createElement("button");
toggle.type = "button";
toggle.className = "fb-toggle";
toggle.setAttribute("aria-pressed", "false");
toggle.innerHTML = "Comment <kbd>C</kbd>";
document.body.append(toggle);
const ours = (element: Element) => element.closest(".fb-ui, .fb-toggle") !== null;

let on = false;
let notes: Note[] = [];
let hovered: Element | null = null;
const outline = document.createElement("div");
outline.className = "fb-ui fb-outline";
document.body.append(outline);
const pins = document.createElement("div");
pins.className = "fb-ui fb-pins";
document.body.append(pins);

// A path that finds the element again: from the nearest ancestor with an id, each step its
// tag and its place among its siblings of that tag.
const pathOf = (element: Element): string => {
  const steps: string[] = [];
  let at: Element | null = element;
  while (at && at !== document.body) {
    if (at.id) {
      steps.unshift(`#${CSS.escape(at.id)}`);
      break;
    }
    const tag = at.tagName.toLowerCase();
    const parent: Element | null = at.parentElement;
    const same = parent
      ? [...parent.children].filter((child) => child.tagName === at?.tagName)
      : [];
    steps.unshift(same.length > 1 ? `${tag}:nth-of-type(${same.indexOf(at) + 1})` : tag);
    at = parent;
  }
  return steps.join(" > ");
};

// Where it is, as a person says it: the section's label, else its headline. A mockup's page with
// no sections says its region instead: the sidebar, the search, the article's headline.
const sectionOf = (element: Element): string => {
  const section =
    element.closest("section, header, footer") ??
    element.closest("aside, nav, [role=dialog], article, main");
  if (!section) return "";
  const label =
    section.getAttribute("aria-label") ?? section.querySelector(".lab span, h1, h2")?.textContent;
  return (label ?? section.tagName.toLowerCase()).trim().replace(/\s+/g, " ");
};

const wordsOf = (element: Element) =>
  (element.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 140);

const place = (box: HTMLElement, rect: DOMRect) => {
  box.style.top = `${rect.top + scrollY}px`;
  box.style.left = `${rect.left + scrollX}px`;
  box.style.width = `${rect.width}px`;
  box.style.height = `${rect.height}px`;
};

const drawPins = () => {
  pins.replaceChildren();
  notes.forEach((note, i) => {
    const element = document.querySelector(note.selector);
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const pin = document.createElement("button");
    pin.type = "button";
    const last = note.replies?.at(-1);
    pin.className = last?.by === "agent" ? "fb-pin answered" : "fb-pin";
    pin.textContent = String(i + 1);
    pin.title = last ? `${note.comment}\n\n${last.by}: ${last.text}` : note.comment;
    pin.style.top = `${rect.top + scrollY - 10}px`;
    pin.style.left = `${rect.right + scrollX - 10}px`;
    pin.addEventListener("click", (event) => {
      event.stopPropagation();
      openNote(note, i, pin.getBoundingClientRect());
    });
    pins.append(pin);
  });
};

let seen = "";
const load = async () => {
  const text = await (await fetch(api)).text();
  if (text === seen) return;
  seen = text;
  notes = (JSON.parse(text) as Note[]).filter((note) => note.page === location.pathname);
  drawPins();
};

let popover: HTMLElement | null = null;
const close = () => {
  popover?.remove();
  popover = null;
};

// A click anywhere else closes the open note, as a popover does.
document.addEventListener(
  "mousedown",
  (event) => {
    if (popover && !popover.contains(event.target as Node)) close();
  },
  true,
);

const at = (box: HTMLElement, rect: DOMRect) => {
  box.style.top = `${rect.bottom + scrollY + 8}px`;
  box.style.left = `${Math.min(rect.left + scrollX, scrollX + innerWidth - 340)}px`;
};

const write = (element: Element) => {
  close();
  const box = document.createElement("form");
  box.className = "fb-ui fb-pop";
  const where = document.createElement("div");
  where.className = "fb-where";
  where.textContent = `${sectionOf(element)} · ${element.tagName.toLowerCase()} · ${wordsOf(element).slice(0, 60)}`;
  const field = document.createElement("textarea");
  field.placeholder = "What should change here?";
  field.rows = 4;
  const actions = document.createElement("div");
  actions.className = "fb-actions";
  actions.innerHTML =
    '<span class="fb-hint">⌘↵ to save · esc to cancel</span><button type="button" data-cancel>Cancel</button><button type="submit">Save</button>';
  box.append(where, field, actions);
  at(box, element.getBoundingClientRect());
  document.body.append(box);
  popover = box;
  field.focus();
  const submit = async () => {
    const comment = field.value.trim();
    if (!comment) return close();
    await fetch(api, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        page: location.pathname,
        section: sectionOf(element),
        selector: pathOf(element),
        text: wordsOf(element),
        comment,
      }),
    });
    close();
    await load();
  };
  box.addEventListener("submit", (event) => {
    event.preventDefault();
    void submit();
  });
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.metaKey) void submit();
    if (event.key === "Escape") close();
  });
  box.querySelector("[data-cancel]")?.addEventListener("click", close);
};

const line = (by: string, text: string) => {
  const said = document.createElement("div");
  said.className = `fb-said fb-${by}`;
  const who = document.createElement("span");
  who.textContent = by === "agent" ? "agent" : "you";
  const words = document.createElement("p");
  words.textContent = text;
  said.append(who, words);
  return said;
};

const openNote = (note: Note, i: number, rect: DOMRect) => {
  close();
  const box = document.createElement("form");
  box.className = "fb-ui fb-pop";
  const where = document.createElement("div");
  where.className = "fb-where";
  where.textContent = `${i + 1} · ${note.section}`;
  const thread = document.createElement("div");
  thread.className = "fb-thread";
  thread.append(
    line("you", note.comment),
    ...(note.replies ?? []).map((reply) => line(reply.by, reply.text)),
  );
  const field = document.createElement("textarea");
  field.placeholder = "Reply";
  field.rows = 2;
  const actions = document.createElement("div");
  actions.className = "fb-actions";
  actions.innerHTML =
    '<button type="button" data-resolve>Resolve</button><button type="submit">Reply</button>';
  box.append(where, thread, field, actions);
  at(box, rect);
  document.body.append(box);
  popover = box;
  const reply = async () => {
    const text = field.value.trim();
    if (!text) return;
    await fetch(`${api}/reply`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: note.id, text, by: "you" }),
    });
    close();
    await load();
  };
  box.addEventListener("submit", (event) => {
    event.preventDefault();
    void reply();
  });
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.metaKey) void reply();
    if (event.key === "Escape") close();
  });
  box.querySelector("[data-resolve]")?.addEventListener("click", async () => {
    await fetch(`${api}?id=${encodeURIComponent(note.id)}`, { method: "DELETE" });
    close();
    await load();
  });
};

const setMode = (value: boolean) => {
  on = value;
  document.documentElement.classList.toggle("fb-on", on);
  toggle.setAttribute("aria-pressed", String(on));
  if (!on) {
    outline.style.display = "none";
    hovered = null;
  }
};

toggle.addEventListener("click", () => setMode(!on));
addEventListener("keydown", (event) => {
  const typing = (event.target as Element | null)?.closest("input, textarea, [contenteditable]");
  if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === "c" || event.key === "C") setMode(!on);
  if (event.key === "Escape") {
    close();
    setMode(false);
  }
});

document.addEventListener(
  "mousemove",
  (event) => {
    if (!on) return;
    const element = event.target as Element;
    if (ours(element) || element === hovered) return;
    hovered = element;
    outline.style.display = "block";
    place(outline, element.getBoundingClientRect());
  },
  true,
);

// In comment mode a click leaves a note instead of doing what it would do.
document.addEventListener(
  "click",
  (event) => {
    const element = event.target as Element;
    if (!on || ours(element)) return;
    event.preventDefault();
    event.stopPropagation();
    setMode(false);
    write(element);
  },
  true,
);

addEventListener("resize", drawPins);
addEventListener("load", drawPins);
document.fonts?.ready.then(drawPins);
void load();
setInterval(() => {
  if (document.visibilityState === "visible") void load();
}, 4000);
