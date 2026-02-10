
export enum TaskType {
  TASK_1 = 'TASK_1',
  TASK_2 = 'TASK_2',
  TASK_3 = 'TASK_3'
}

export interface TaskInfo {
  id: TaskType;
  title: string;
  description: string;
  objective: string;
}
