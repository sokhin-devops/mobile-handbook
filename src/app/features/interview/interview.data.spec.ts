import { INTERVIEW_LOADERS } from './data';
import { INTERVIEW_TOPICS } from './interview.menu';

describe('interview data', () => {
  it.each(INTERVIEW_TOPICS.map((t) => t.key))('%s is complete and consistent', async (key) => {
    const topic = await INTERVIEW_LOADERS[key]();
    expect(topic.key).toBe(key);
    expect(topic.title).toBeTruthy();
    expect(topic.lede).toBeTruthy();
    expect(topic.tone || topic.icon).toBeTruthy();

    const ids = topic.sections.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(topic.sections.length).toBeGreaterThanOrEqual(7);

    const questions = topic.sections.flatMap((s) => s.questions);
    expect(new Set(questions.map((q) => q.q)).size).toBe(questions.length);
    for (const section of topic.sections) {
      expect(section.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(section.short).toBeTruthy();
      expect(section.questions.length).toBeGreaterThanOrEqual(5);
    }
    for (const q of questions) {
      expect(['junior', 'mid', 'senior']).toContain(q.level);
      expect(q.a.trim()).not.toBe('');
      expect(q.remember.trim()).not.toBe('');
      if (q.code) expect(['dart', 'kotlin', 'swift', 'tsx', 'plain']).toContain(q.code.lang);
    }
  });
});
