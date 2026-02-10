
import React from 'react';
import { TaskType, TaskInfo } from './types';

export const TASKS: TaskInfo[] = [
  {
    id: TaskType.TASK_1,
    title: 'Завдання 1',
    description: 'Базові div-контейнери та вкладені блоки.',
    objective: 'Навчитися створювати контейнер і вкладені блоки з різними кольорами та висотою.'
  },
  {
    id: TaskType.TASK_2,
    title: 'Завдання 2',
    description: 'Центрування та обмеження ширини.',
    objective: 'Використання max-width та margin: 0 auto для центрованого розташування контейнера.'
  },
  {
    id: TaskType.TASK_3,
    title: 'Завдання 3',
    description: 'Макет у 3 колонки (Flexbox).',
    objective: 'Створення адаптивного 3-колонкового макету за допомогою CSS Flexbox.'
  }
];
