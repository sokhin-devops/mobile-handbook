import { COMPARISONS } from './data/comparisons.data';
import { inlineSegments, parseGlance, parsePhrasebook, tokenize } from './compare.utils';

/**
 * Section ids and row counts produced by the original single-file page
 * ("Mobile Frameworks Compared.html") for each comparison. The Angular port
 * must render exactly the same content.
 */
const ORIGINAL: Record<string, { glance: number; sections: string[] }> = {
  'native-kotlin': {
    glance: 18,
    sections: [
      'mental-model:12',
      'kotlin-for-dart-developers:28',
      'layout:17',
      'modifier:14',
      'components:20',
      'state-and-lifecycle:13',
      'async-and-streams:13',
      'animation:30',
      'navigation:10',
      'theme-and-resources:14',
      'tooling-and-testing:13',
    ],
  },
  kmp: {
    glance: 17,
    sections: [
      'sharing-and-platform-code:16',
      'mental-model:12',
      'kotlin-for-dart-developers:28',
      'layout:17',
      'modifier:14',
      'components:20',
      'state-and-lifecycle:13',
      'async-and-streams:13',
      'animation:29',
      'navigation:10',
      'theme-and-resources:13',
      'tooling-and-testing:12',
    ],
  },
  swiftui: {
    glance: 18,
    sections: [
      'mental-model:11',
      'swift-for-dart-developers:31',
      'layout:16',
      'modifiers:14',
      'components:23',
      'state-and-data-flow:13',
      'concurrency-and-networking:13',
      'animation:11',
      'navigation:11',
      'theme-and-resources:11',
      'tooling-and-testing:11',
    ],
  },
  'native-vs-kmp': {
    glance: 16,
    sections: ['project-and-build:7', 'platform-code:6', 'libraries:17', 'ios-interop:7'],
  },
  'react-native': {
    glance: 21,
    sections: [
      'mental-model:11',
      'typescript-for-dart-developers:23',
      'layout:16',
      'styling:9',
      'components:13',
      'state-and-lifecycle:10',
      'async-and-data:11',
      'animation:9',
      'navigation:9',
      'theme-and-resources:7',
      'platform-code:7',
      'tooling-and-testing:11',
    ],
  },
};

describe('compare utils', () => {
  it('tokenizes keywords, strings, numbers, annotations and comments', () => {
    expect(tokenize('@Composable fun a() = "x" + 12 // done', 'kotlin')).toEqual([
      { text: '@Composable', kind: 'a' },
      { text: ' ', kind: '' },
      { text: 'fun', kind: 'k' },
      { text: ' a() = ', kind: '' },
      { text: '"x"', kind: 's' },
      { text: ' + ', kind: '' },
      { text: '12', kind: 'n' },
      { text: ' ', kind: '' },
      { text: '// done', kind: 'c' },
    ]);
    expect(tokenize('app/src', 'plain')).toEqual([{ text: 'app/src', kind: '' }]);
  });

  it('splits inline code marked with backticks', () => {
    expect(inlineSegments('use `tint` here')).toEqual([
      { text: 'use ', code: false },
      { text: 'tint', code: true },
      { text: ' here', code: false },
    ]);
  });

  it('parses tagged sections, tagged rows, prose cells and notes', () => {
    const raw = [
      '# Only here | Here @a',
      'x ⇒ y',
      '# Shared',
      '> Intro',
      '[b] skipped ⇒ row',
      '[a] code ⇒ ~Prose ¦ A note',
    ].join('\n');
    expect(parsePhrasebook(raw, 'b').map((s) => s.id)).toEqual(['shared']);
    const [only, shared] = parsePhrasebook(raw, 'a');
    expect(only.short).toBe('Here');
    expect(shared.intro).toBe('Intro');
    expect(shared.rows).toEqual([
      {
        left: { prose: false, text: 'code' },
        right: { prose: true, text: 'Prose' },
        note: 'A note',
      },
    ]);
  });

  describe.each(COMPARISONS.map((c) => [c.key, c] as const))('%s', (key, comparison) => {
    it('matches the original page content', () => {
      const sections = parsePhrasebook(comparison.phrasebook, comparison.tag);
      expect(parseGlance(comparison.glance)).toHaveLength(ORIGINAL[key].glance);
      expect(sections.map((s) => `${s.id}:${s.rows.length}`)).toEqual(ORIGINAL[key].sections);
    });

    it('has unique section ids', () => {
      const ids = [
        'at-a-glance',
        'which-to-choose',
        'pitfalls',
        ...parsePhrasebook(comparison.phrasebook, comparison.tag).map((s) => s.id),
      ];
      expect(new Set(ids).size).toBe(ids.length);
    });
  });
});
