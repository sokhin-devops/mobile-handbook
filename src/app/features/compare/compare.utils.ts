import {
  CodeLang,
  GlanceRow,
  InlineSegment,
  PhraseCell,
  PhraseSection,
  Token,
  TokenKind,
} from './compare.model';

/**
 * Groups: 1 comment, 2 string, 3 annotation, 4 keyword, 5 number.
 * Simple on purpose: enough to colour short examples, not a full lexer.
 */
const GRAMMAR: Partial<Record<CodeLang, RegExp>> = {
  kotlin:
    /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|(@\w+)|\b(fun|val|var|when|if|else|object|class|data|sealed|enum|interface|private|const|suspend|by|it|null|in|is|true|false|typealias|lateinit|override|return|expect|actual)\b|\b(0x[0-9A-Fa-f]+|\d+(?:\.\d+)?f?)\b/g,
  dart: /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(@\w+)|\b(final|var|void|const|required|late|async|await|return|switch|case|class|extends|static|this|null|true|false|enum|sealed|mixin|extension|on|typedef|yield|if|else|with|try|catch)\b|\b(0x[0-9A-Fa-f]+|\d+(?:\.\d+)?)\b/g,
  tsx: /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\\n]|\\.)*`)|(@\w+)|\b(const|let|var|function|return|if|else|import|from|export|default|async|await|type|interface|new|null|undefined|true|false|typeof|as|extends|class|switch|case|for|of|in|try|catch|throw)\b|\b(\d+(?:\.\d+)?)\b/g,
  swift:
    /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|([@#]\w+)|\b(struct|class|enum|protocol|extension|func|var|let|if|else|guard|return|switch|case|default|for|in|while|import|some|any|private|fileprivate|static|lazy|throws|throw|try|await|async|do|catch|self|nil|true|false|init|typealias|actor|where|is|as|mutating)\b|\b(\d+(?:\.\d+)?)\b/g,
};

const KINDS: TokenKind[] = ['c', 's', 'a', 'k', 'n'];

/** Splits one line of code into coloured tokens. */
export function tokenize(line: string, lang: CodeLang): Token[] {
  const grammar = GRAMMAR[lang];
  if (!grammar) {
    return [{ text: line, kind: '' }];
  }
  const tokens: Token[] = [];
  let last = 0;
  for (const match of line.matchAll(new RegExp(grammar.source, 'g'))) {
    const index = match.index ?? 0;
    if (index > last) {
      tokens.push({ text: line.slice(last, index), kind: '' });
    }
    const group = match.slice(1).findIndex((value) => value !== undefined);
    tokens.push({ text: match[0], kind: KINDS[group] ?? '' });
    last = index + match[0].length;
  }
  if (last < line.length) {
    tokens.push({ text: line.slice(last), kind: '' });
  }
  return tokens;
}

/** Code to lines of tokens. `⏎` (used in the phrasebook) is a line break. */
export function tokenizeLines(code: string, lang: CodeLang): Token[][] {
  return code
    .replace(/⏎/g, '\n')
    .split('\n')
    .map((line) => tokenize(line, lang));
}

/** "Use `x` here" → text and code segments. */
export function inlineSegments(text: string): InlineSegment[] {
  return text
    .split('`')
    .map((part, index) => ({ text: part, code: index % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}

/** Plain, lower-cased text for search (backticks removed). */
export function searchText(...parts: string[]): string {
  return parts.join(' ').replace(/[`⏎~]/g, ' ').toLowerCase();
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** "Label ⇒ left ⇒ right" per line. */
export function parseGlance(raw: string): GlanceRow[] {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label = '', left = '', right = ''] = line.split(' ⇒ ');
      return { label, left, right };
    });
}

function cell(text: string): PhraseCell {
  return text.startsWith('~')
    ? { prose: true, text: text.slice(1).trim() }
    : { prose: false, text };
}

/**
 * Parses the phrasebook format (see data/phrasebook.data.ts) and keeps only
 * the sections and rows that apply to `tag`.
 */
export function parsePhrasebook(raw: string, tag: string): PhraseSection[] {
  const sections: PhraseSection[] = [];
  let current: PhraseSection | null = null;

  for (const rawLine of raw.split('\n')) {
    let line = rawLine.trim();
    if (!line) continue;

    if (line.startsWith('# ')) {
      let heading = line.slice(2);
      const only = heading.match(/ @([\w-]+)$/);
      if (only) {
        heading = heading.slice(0, only.index);
      }
      const [title = '', short] = heading.split(' | ');
      current =
        only && only[1] !== tag
          ? null
          : { id: slugify(title), title, short: short ?? title, intro: '', rows: [] };
      if (current) sections.push(current);
      continue;
    }
    if (!current) continue;

    const rowTag = line.match(/^\[([\w-]+)\] /);
    if (rowTag) {
      if (rowTag[1] !== tag) continue;
      line = line.slice(rowTag[0].length);
    }
    if (line.startsWith('> ')) {
      current.intro = line.slice(2);
      continue;
    }
    const [left = '', rest = ''] = line.split(' ⇒ ');
    const [right = '', note = ''] = rest.split(' ¦ ');
    current.rows.push({ left: cell(left), right: cell(right), note });
  }
  return sections;
}
