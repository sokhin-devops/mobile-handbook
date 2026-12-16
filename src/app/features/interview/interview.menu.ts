import { MenuItem } from '../../core/models/menu.model';

/** Interview topics, in menu order. Keys match data/<key>.interview.ts. */
export const INTERVIEW_TOPICS = [
  { key: 'programming', icon: 'pi pi-code' },
  { key: 'dart', icon: 'pi pi-bolt' },
  { key: 'flutter', icon: 'pi pi-mobile' },
  { key: 'kotlin', icon: 'pi pi-code' },
  { key: 'android', icon: 'pi pi-android' },
  { key: 'kmp', icon: 'pi pi-share-alt' },
  { key: 'swift', icon: 'pi pi-apple' },
  { key: 'ios', icon: 'pi pi-apple' },
  { key: 'react-native', icon: 'pi pi-mobile' },
  { key: 'architecture', icon: 'pi pi-sitemap' },
  { key: 'networking', icon: 'pi pi-database' },
  { key: 'integrations', icon: 'pi pi-box' },
  { key: 'testing', icon: 'pi pi-check-circle' },
  { key: 'performance', icon: 'pi pi-shield' },
] as const;

export type InterviewKey = (typeof INTERVIEW_TOPICS)[number]['key'];

export const INTERVIEW_MENU: MenuItem = {
  id: 'interview',
  label: 'menu.interview',
  shortLabel: 'menuShort.interview',
  icon: 'pi pi-comments',
  children: INTERVIEW_TOPICS.map((topic) => ({
    id: `interview-${topic.key}`,
    label: `interview.topics.${topic.key}`,
    icon: topic.icon,
    route: `/interview/${topic.key}`,
  })),
};
