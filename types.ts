export enum ModuleLevel {
  LEVEL_1 = 'Level 1: Full Use',
  LEVEL_2 = 'Level 2: Limited Use',
  LEVEL_3 = 'Level 3: No Use',
}

export enum WorkType {
  FORMATIVE = 'Formative (Learning)',
  SUMMATIVE = 'Summative (Assessment)',
}

export interface WorkflowStep {
  title: string;
  masteryPath: string;
  colonisedPath: string;
  icon: string;
}

export interface LogEntry {
  date: string;
  tool: string;
  prompt: string;
  usageDescription: string;
  verification: string;
}

export type ViewState = 'HOME' | 'WORKFLOWS' | 'LOG_BUILDER' | 'ADVISOR' | 'DECISION_TREE' | 'RULES' | 'FLOWCHART';