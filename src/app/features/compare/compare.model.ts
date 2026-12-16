/** Colour family of a technology: Flutter, Compose, Kotlin Multiplatform, SwiftUI, React Native. */
export type Tone = 'fl' | 'co' | 'mp' | 'sw' | 'rn';

/** Languages the highlighter knows; 'plain' is shown as is. */
export type CodeLang = 'dart' | 'kotlin' | 'swift' | 'tsx' | 'plain';

export interface TechSide {
  label: string;
  tone: Tone;
  lang: CodeLang;
}

export interface CodeWindow {
  title: string;
  /** Short label on the right of the window bar, e.g. "Kotlin". */
  tag: string;
  lang: CodeLang;
  /** Line index (from 0) to the layer number shown next to it. */
  marks?: Record<number, number>;
  code: string;
}

export interface Pick {
  title: string;
  items: string[];
}

export interface Tip {
  title: string;
  text: string;
  lang: CodeLang;
  code: string;
}

/**
 * Text fields may mark inline code with backticks, e.g. "uses `tint`".
 */
export interface Comparison {
  /** Route path and phrasebook filter tag. */
  key: string;
  /** Rows tagged [tag] or sections tagged @tag in the phrasebook apply only here. */
  tag: string;
  left: TechSide;
  right: TechSide;
  /** Raw "at a glance" table, see data/glance.data.ts. */
  glance: string;
  /** Raw phrasebook, see data/phrasebook.data.ts. */
  phrasebook: string;
  hero: {
    title: string;
    lede: string;
    figureLabel: string;
    left: CodeWindow;
    right: CodeWindow;
    icon: 'hand' | 'move';
    result: string;
    caption: string;
  };
  overview: {
    glanceIntro: string;
    choose: { title: string; intro: string; picks: Pick[]; after: string };
    pitfalls: { title: string; intro: string; tips: Tip[] };
  };
  bookIntro: { title: string; text: string };
}

// ---- Parsed and derived shapes used by the page ----

export type TokenKind = 'k' | 's' | 'n' | 'a' | 'c' | '';

export interface Token {
  text: string;
  /** k keyword, s string, n number, a annotation, c comment, '' plain. */
  kind: TokenKind;
}

export interface InlineSegment {
  text: string;
  code: boolean;
}

export interface GlanceRow {
  label: string;
  left: string;
  right: string;
}

/** A phrasebook cell: prose (from a leading ~) or code. */
export interface PhraseCell {
  prose: boolean;
  text: string;
}

export interface PhraseRow {
  left: PhraseCell;
  right: PhraseCell;
  note: string;
}

export interface PhraseSection {
  id: string;
  title: string;
  short: string;
  intro: string;
  rows: PhraseRow[];
}

/** One entry of the section navigation, with the search text of each item in it. */
export interface NavSection {
  id: string;
  short: string;
  /** Translation key of the group heading. */
  group: string;
  /** Lower-cased text of each searchable item, in order. */
  units: string[];
}

export interface NavGroup {
  /** Translation key of the group heading. */
  label: string;
  sections: NavSection[];
}
