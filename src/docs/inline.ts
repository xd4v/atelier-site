// A description's words as a page shows them: its `code` as code, all else escaped. A meta
// description, a card and llms.txt keep the text as written, its backticks dropped where Markdown
// is not read.
const escape = (text: string) =>
  text.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c,
  );

export const inlineHtml = (text: string): string =>
  text
    .split(/(`[^`]+`)/)
    .map((part) =>
      part.startsWith("`") && part.endsWith("`")
        ? `<code>${escape(part.slice(1, -1))}</code>`
        : escape(part),
    )
    .join("");

export const unmarked = (text: string): string => text.replace(/`/g, "");
