// Client JavaScript, the docs' search: ⌘K, Ctrl-K or / opens it, the arrows move, Enter goes to
// the heading found, Esc closes. It is the docs' one script besides the copy button, on the docs'
// pages only (and the 404, which searches for what it could not find): a fuzzy search needs the
// words typed, and there is no server to send them to. Nothing depends on it: without it the
// search link goes to the list of every page (/docs), and the sidebar reaches each one.
//
// Its index is the site's own file, /docs/search.json, made as the site is built (the policy
// stays 'self'), fetched the first time the search opens. The matching is ./match.ts.
import { excerpt, prepare, search, type Prepared, type Record } from "./match";

const dialog = document.querySelector<HTMLDialogElement>("dialog.search");
const field = dialog?.querySelector<HTMLInputElement>("input");
const list = dialog?.querySelector<HTMLUListElement>(".results");
const count = dialog?.querySelector<HTMLElement>(".count");

let index: Promise<Prepared[]> | undefined;
const load = () =>
  (index ??= fetch("/docs/search.json")
    .then((response) => response.json() as Promise<Record[]>)
    .then(prepare)
    .catch(() => {
      index = undefined;
      return [];
    }));

let found: { url: string }[] = [];
let selected = 0;

/** `text` with the words found lit, as nodes: never HTML from the index. */
function lit(text: string, words: string[]): Node[] {
  if (!words.length) return [document.createTextNode(text)];
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "gi");
  return text.split(pattern).map((part, i) => {
    if (i % 2 === 0) return document.createTextNode(part);
    const mark = document.createElement("mark");
    mark.textContent = part;
    return mark;
  });
}

function select(at: number) {
  if (!list || !field) return;
  const items = [...list.querySelectorAll<HTMLAnchorElement>("a")];
  if (!items.length) return;
  selected = (at + items.length) % items.length;
  items.forEach((item, i) => item.setAttribute("aria-selected", String(i === selected)));
  const item = items[selected];
  field.setAttribute("aria-activedescendant", item?.id ?? "");
  item?.scrollIntoView({ block: "nearest" });
}

async function show(query: string) {
  if (!list || !count) return;
  const prepared = await load();
  if (field && field.value !== query) return;
  const results = search(query, prepared);
  found = results.map((result) => ({ url: result.record.url }));
  list.replaceChildren(
    ...results.map((result, i) => {
      const { record } = result;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = record.url;
      link.id = `search-result-${i}`;
      link.setAttribute("role", "option");
      const title = document.createElement("span");
      title.className = "r-title";
      title.append(...lit(record.heading || record.page, result.words));
      const where = document.createElement("span");
      where.className = "r-where";
      where.textContent = record.heading ? `${record.section} / ${record.page}` : record.section;
      const text = document.createElement("span");
      text.className = "r-text";
      text.append(...lit(excerpt(record.text, result.words), result.words));
      link.append(title, where, text);
      link.addEventListener("mousemove", () => {
        if (selected !== i) select(i);
      });
      link.addEventListener("click", () => dialog?.close());
      item.append(link);
      return item;
    }),
  );
  field?.setAttribute("aria-expanded", String(results.length > 0));
  count.textContent = query.trim()
    ? results.length
      ? `${results.length} found`
      : "nothing matches"
    : "";
  select(0);
}

export function open(query = "") {
  if (!dialog || !field) return;
  if (!dialog.open) dialog.showModal();
  field.value = query;
  field.focus();
  field.select();
  void show(query);
}

if (dialog && field) {
  document.querySelectorAll<HTMLAnchorElement>("[data-search]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      open(field.value);
    });
  });
  addEventListener("keydown", (event) => {
    const typing = (event.target as Element | null)?.closest("input, textarea, [contenteditable]");
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.open) dialog.close();
      else open(field.value);
    } else if (event.key === "/" && !typing && !dialog.open) {
      event.preventDefault();
      open(field.value);
    }
  });
  field.addEventListener("input", () => void show(field.value));
  field.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || (event.ctrlKey && event.key === "n")) {
      event.preventDefault();
      select(selected + 1);
    } else if (event.key === "ArrowUp" || (event.ctrlKey && event.key === "p")) {
      event.preventDefault();
      select(selected - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const url = found[selected]?.url;
      if (url) {
        dialog.close();
        location.href = url;
      }
    }
  });
  // A click on the backdrop, outside the panel, closes it.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
