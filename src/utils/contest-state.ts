import type { Contest } from '../types';

export type ContestState = 'upcoming' | 'running' | 'ended';

export function getContestState(contest: Contest, now = Date.now()): ContestState {
  const start = contest.startTimeSeconds * 1000;
  const end = start + contest.durationSeconds * 1000;
  if (now < start) return 'upcoming';
  if (now <= end) return 'running';
  return 'ended';
}

export function getContestStateKey(state: ContestState) {
  if (state === 'upcoming') return 'contest.stateUpcoming' as const;
  if (state === 'running') return 'contest.stateRunning' as const;
  return 'contest.stateEnded' as const;
}

export function getContestStateColors(state: ContestState): {
  tag: string;
  bar: string;
} {
  if (state === 'upcoming') {
    return {
      tag: 'bg-[var(--color-primary-weak)] text-[var(--color-primary)]',
      bar: 'bg-[var(--color-primary)]',
    };
  }
  if (state === 'running') {
    return {
      tag: 'bg-[var(--color-success-weak)] text-[var(--color-success)]',
      bar: 'bg-[var(--color-success)]',
    };
  }
  return {
    tag: 'bg-[var(--color-surface-muted)] text-[var(--color-text-muted)]',
    bar: 'bg-[rgba(148,163,184,0.62)]',
  };
}
