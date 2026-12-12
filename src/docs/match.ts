// The docs' search, its matching: what is typed against the index (/docs/search.json), a section
// of a page a record. Our own, no dependency, small enough to read:
//
// - each word typed must be found in a record: as a word there, the start of one, or one a letter
//   or two off (`wroktree` finds worktree; two for words of eight letters and more), in its
//   heading, its page's title or its text, the heading counting most;
// - a word found nowhere as a word may still be the letters of a heading or a title in order, as
//   the app's ⌘P finds them (core/src/fuzzy.rs: `dtbc`, "Drag tasks between columns").
//
// Pure: the search's script (./search.ts) and the build's checks call it alike.

export type Record = {
  /** The page's title. */
  page: string;
  /** Its section in the sidebar. */
  section: string;
  /** The heading this part of the page is under; none for the page's opening. */
  heading: string;
  /** Where it lands: the page, at the heading's anchor. */
  url: string;
  /** Its words, as plain text. */
  text: string;
};

/** A record found, and the words of it that matched, to light where it is shown. */
export type Found = { record: Record; score: number; words: string[] };

/** Lower case, accents off: `Café` is cafe. */
export const fold = (text: string): string =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** The words of a text, folded; `wait_for_exit` is that word and its three parts. */
export function wordsOf(text: string): string[] {
  const words = fold(text).match(/[\p{L}\p{N}_]+/gu) ?? [];
  return words.flatMap((word) =>
    word.includes("_") ? [word, ...word.split("_").filter(Boolean)] : [word],
  );
}

/** How many letters apart two words are (a letter added, dropped, changed or two swapped), up to `most`. */
export function distance(a: string, b: string, most: number): number {
  if (Math.abs(a.length - b.length) > most) return most + 1;
  let before: number[] = [];
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let least = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let value = Math.min(previous[j]! + 1, row[j - 1]! + 1, previous[j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        value = Math.min(value, before[j - 2]! + 1);
      }
      row.push(value);
      least = Math.min(least, value);
    }
    if (least > most) return most + 1;
    before = previous;
    previous = row;
  }
  return previous[b.length]!;
}

/** How many letters a word typed may be off: none under four, one, two from eight. */
const slack = (word: string) => (word.length >= 8 ? 2 : word.length >= 4 ? 1 : 0);

/** How well `typed` matches one of `words`, and which: 0 when it does not. */
function matchWord(typed: string, words: string[]): [number, string] {
  let best: [number, string] = [0, ""];
  const most = slack(typed);
  const take = (score: number, word: string) => {
    if (score > best[0]) best = [score, word];
  };
  for (const word of words) {
    if (word === typed) return [10, word];
    if (typed.length >= 2 && word.startsWith(typed)) take(8, word);
    else if (most) {
      const whole = distance(typed, word, most);
      if (whole <= most) take(6 - whole, word);
      // Typing it still, a letter off: `wrokt` is the start of worktree.
      else if (word.length > typed.length && distance(typed, word.slice(0, typed.length), 1) <= 1) {
        take(3, word);
      }
    }
  }
  return best;
}

/**
 * The app's ⌘P match (core/src/fuzzy.rs): the letters typed in order in `text`, a letter starting
 * a word, the first letter and a run of letters each worth more. 0 when they are not all there.
 */
export function letters(typed: string, text: string): number {
  const query = [...fold(typed)];
  const chars = [...text];
  const lowered = [...fold(text)];
  if (!query.length || lowered.length !== chars.length) return 0;
  const worth = chars.map((c, at) => {
    const prev = chars[at - 1];
    const starts =
      at === 0 ||
      (prev !== undefined && " -_./:".includes(prev)) ||
      (prev !== undefined &&
        prev.toLowerCase() === prev &&
        c.toUpperCase() === c &&
        c !== c.toLowerCase());
    return 1 + (starts ? 8 : 0) + (at === 0 ? 4 : 0);
  });
  let best: (number | undefined)[] = lowered.map((c, at) =>
    c === query[0] ? worth[at] : undefined,
  );
  for (const letter of query.slice(1)) {
    const next: (number | undefined)[] = new Array(lowered.length).fill(undefined);
    let before: number | undefined;
    for (let at = 1; at < lowered.length; at++) {
      if (at >= 2 && best[at - 2] !== undefined)
        before = Math.max(before ?? -Infinity, best[at - 2]!);
      if (lowered[at] !== letter) continue;
      const gap = before === undefined ? undefined : before + worth[at]!;
      const run = best[at - 1] === undefined ? undefined : best[at - 1]! + worth[at]! + 5;
      next[at] = gap === undefined ? run : run === undefined ? gap : Math.max(gap, run);
    }
    best = next;
  }
  const top = Math.max(...best.map((score) => score ?? -Infinity));
  return Number.isFinite(top) ? top : 0;
}

/** Each record's words, folded once, so a keystroke only compares. */
export type Prepared = { record: Record; heading: string[]; page: string[]; text: string[] };

export const prepare = (records: Record[]): Prepared[] =>
  records.map((record) => ({
    record,
    heading: wordsOf(record.heading),
    page: wordsOf(record.page),
    text: wordsOf(record.text),
  }));

/** The records that match `query`, best first, at most `most`; equal scores keep the docs' order. */
export function search(query: string, prepared: Prepared[], most = 8): Found[] {
  const typed = wordsOf(query);
  if (!typed.length) return [];
  const found: Found[] = [];
  for (const item of prepared) {
    let score = 0;
    const hit: string[] = [];
    for (const word of typed) {
      const [heading, inHeading] = matchWord(word, item.heading);
      const [page, inPage] = matchWord(word, item.page);
      const [text, inText] = matchWord(word, item.text);
      let best = Math.max(heading * 3, page * 2, text);
      // The words to light in what is shown: the heading's, the title's and the text's found.
      hit.push(...[inHeading, inPage, inText].filter(Boolean));
      if (!best && typed.length === 1) {
        const byLetters = Math.max(
          letters(word, item.record.heading),
          letters(word, item.record.page),
        );
        if (byLetters >= 9 * word.length) best = 4;
      }
      if (!best) {
        score = 0;
        break;
      }
      score += best;
    }
    if (score)
      found.push({ record: item.record, score: score + (item.record.heading ? 0 : 1), words: hit });
  }
  return found.sort((a, b) => b.score - a.score).slice(0, most);
}

/** The words of `text` around the first one found, at most `width` characters. */
export function excerpt(text: string, words: string[], width = 140): string {
  const folded = fold(text);
  let at = -1;
  for (const word of words) {
    const where = folded.search(new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
    if (where >= 0 && (at < 0 || where < at)) at = where;
  }
  if (at < 0 || text.length <= width)
    return text.slice(0, width) + (text.length > width ? "…" : "");
  // From the start of a word, about 30 characters before the one found.
  let start = Math.max(0, at - 30);
  if (start > 0) start = text.indexOf(" ", start) + 1 || start;
  const cut = text.slice(start, start + width);
  return (start ? "…" : "") + cut + (start + width < text.length ? "…" : "");
}
