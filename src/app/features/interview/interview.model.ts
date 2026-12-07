import { CodeLang, Tone } from '../compare/compare.model';

/** How senior the question is. Used for the level filter and the badge. */
export type Level = 'junior' | 'mid' | 'senior';

/**
 * One interview question.
 *
 * Text fields may mark inline code with backticks, e.g. "call `setState`".
 */
export interface InterviewQuestion {
  /** The question as an interviewer would ask it. */
  q: string;
  level: Level;
  /** The model answer: 1–3 short sentences that answer the question directly. */
  a: string;
  /** Optional key points that back up the answer (2–5 short bullets). */
  points?: string[];
  /** Optional short example. Use 'plain' for YAML, JSON, shell, etc. */
  code?: { lang: CodeLang; code: string };
  /** One memorable line to recall the answer under pressure. */
  remember: string;
}

export interface InterviewSection {
  /** Unique within the topic, kebab-case, e.g. 'null-safety'. */
  id: string;
  title: string;
  /** Label in the section menu: 1–2 words. */
  short: string;
  /** Optional one-sentence intro. */
  intro?: string;
  questions: InterviewQuestion[];
}

export interface InterviewTopic {
  /** Route segment: /interview/<key>. Matches the menu item. */
  key: string;
  title: string;
  /** Technology logo, when the topic is one technology. */
  tone?: Tone;
  /** primeicons class when there is no logo, e.g. 'pi pi-sitemap'. */
  icon?: string;
  /** One or two sentences: what this topic covers. */
  lede: string;
  sections: InterviewSection[];
}
