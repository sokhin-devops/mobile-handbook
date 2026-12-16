import { InterviewTopic } from '../interview.model';
import { InterviewKey } from '../interview.menu';

/** Each topic is its own chunk, loaded when its page opens. */
export const INTERVIEW_LOADERS: Record<InterviewKey, () => Promise<InterviewTopic>> = {
  programming: () => import('./programming.interview').then((m) => m.default),
  dart: () => import('./dart.interview').then((m) => m.default),
  flutter: () => import('./flutter.interview').then((m) => m.default),
  kotlin: () => import('./kotlin.interview').then((m) => m.default),
  android: () => import('./android.interview').then((m) => m.default),
  kmp: () => import('./kmp.interview').then((m) => m.default),
  swift: () => import('./swift.interview').then((m) => m.default),
  ios: () => import('./ios.interview').then((m) => m.default),
  'react-native': () => import('./react-native.interview').then((m) => m.default),
  architecture: () => import('./architecture.interview').then((m) => m.default),
  networking: () => import('./networking.interview').then((m) => m.default),
  integrations: () => import('./integrations.interview').then((m) => m.default),
  testing: () => import('./testing.interview').then((m) => m.default),
  performance: () => import('./performance.interview').then((m) => m.default),
};
