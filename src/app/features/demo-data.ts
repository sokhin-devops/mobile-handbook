/** Mock data for the demo pages only. No business logic lives in the layout. */

export type RecordStatus = 'active' | 'pending' | 'inactive';

export interface DemoRecord {
  id: number;
  code: string;
  name: string;
  contact: string;
  status: RecordStatus;
  /** ISO date (yyyy-mm-dd). */
  date: string;
  amount: number;
}

export interface DemoMember {
  id: number;
  name: string;
  email: string;
  role: string;
  status: RecordStatus;
}

/** Small deterministic PRNG so the same seed always gives the same demo data. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STATUSES: RecordStatus[] = ['active', 'pending', 'inactive'];

export function createRecords(count: number, years: number[], seed = 7): DemoRecord[] {
  const random = seededRandom(seed);
  return Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    const year = years[Math.floor(random() * years.length)] ?? new Date().getFullYear();
    const month = String(1 + Math.floor(random() * 12)).padStart(2, '0');
    const day = String(1 + Math.floor(random() * 28)).padStart(2, '0');
    return {
      id: n,
      code: `R-${String(1000 + n)}`,
      name: `Record ${String(n).padStart(3, '0')}`,
      contact: `contact${n}@example.com`,
      status: STATUSES[Math.floor(random() * STATUSES.length)] ?? 'active',
      date: `${year}-${month}-${day}`,
      amount: Math.round(random() * 500000) / 100,
    };
  });
}

export function createMembers(count: number): DemoMember[] {
  const roles = ['role.owner', 'role.admin', 'role.member'];
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Member ${String(i + 1).padStart(2, '0')}`,
    email: `member${i + 1}@example.com`,
    role: roles[i === 0 ? 0 : 1 + (i % 2)] ?? 'role.member',
    status: STATUSES[i % 4 === 3 ? 1 : 0] ?? 'active',
  }));
}

export function statusSeverity(status: RecordStatus): 'success' | 'warn' | 'secondary' {
  return status === 'active' ? 'success' : status === 'pending' ? 'warn' : 'secondary';
}
