import type { CompanionStatus, PracticeProblem, PracticeProblemUpdate } from '../../shared/types';

export interface CreatePracticeProblemInput {
  name: string;
  group: string;
  url: string;
  tests: Array<{ input: string; output: string }>;
}

export class PracticeService {
  static list(): Promise<PracticeProblem[]> {
    return window.api.listPracticeProblems();
  }

  static status(): Promise<CompanionStatus> {
    return window.api.getCompanionStatus();
  }

  static create(input: CreatePracticeProblemInput): Promise<PracticeProblem | null> {
    return window.api.createPracticeProblem(input);
  }

  static update(id: string, updates: PracticeProblemUpdate): Promise<PracticeProblem | null> {
    return window.api.updatePracticeProblem(id, updates);
  }

  static remove(id: string): Promise<boolean> {
    return window.api.deletePracticeProblem(id);
  }

  static onImported(callback: (problem: PracticeProblem) => void): () => void {
    return window.api.onPracticeImported(callback);
  }
}
