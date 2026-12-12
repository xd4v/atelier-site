// Client JavaScript, the copy button's exception (CLAUDE.md), on the docs' pages: a code block's
// Copy puts its code on the clipboard, and Copy as Markdown the page's own Markdown (its `.md`,
// the site's own file). Each says so for a moment. Without it, the code is there to select, and
// Copy as Markdown is a link to the `.md`.
const say = (button: HTMLElement, words: string) => {
  const was = button.textContent;
  button.textContent = words;
  setTimeout(() => (button.textContent = was), 1400);
};

document.querySelectorAll<HTMLButtonElement>(".code .copy").forEach((button) => {
  button.addEventListener("click", () => {
    const code = button.closest(".code")?.querySelector("pre")?.textContent ?? "";
    navigator.clipboard?.writeText(code).then(
      () => say(button, "Copied"),
      () => say(button, "Not copied"),
    );
  });
});

document.querySelectorAll<HTMLAnchorElement>("a[data-copy-markdown]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    fetch(link.href)
      .then((response) => response.text())
      .then((text) => navigator.clipboard.writeText(text))
      .then(
        () => say(link, "Copied"),
        () => say(link, "Not copied"),
      );
  });
});
