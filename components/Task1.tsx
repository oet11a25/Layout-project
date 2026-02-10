
import React from 'react';

/**
 * Завдання 1. Базові div-контейнери
 * 1. Головний контейнер <div class="wrapper">.
 * 2. У ньому — три блоки з класами .box1, .box2, .box3.
 * 3. Для кожного блока задати фон різного кольору та мінімальну висоту 150px.
 */
const Task1: React.FC = () => {
  return (
    <div className="wrapper p-4 bg-slate-50 min-h-full">
      <div className="flex flex-col gap-4">
        <div 
          className="box1 bg-indigo-500 rounded-lg shadow-sm flex items-center justify-center text-white font-bold text-xl border-4 border-indigo-600/20"
          style={{ minHeight: '150px' }}
        >
          Box 1 (Indigo)
        </div>
        <div 
          className="box2 bg-emerald-500 rounded-lg shadow-sm flex items-center justify-center text-white font-bold text-xl border-4 border-emerald-600/20"
          style={{ minHeight: '150px' }}
        >
          Box 2 (Emerald)
        </div>
        <div 
          className="box3 bg-rose-500 rounded-lg shadow-sm flex items-center justify-center text-white font-bold text-xl border-4 border-rose-600/20"
          style={{ minHeight: '150px' }}
        >
          Box 3 (Rose)
        </div>
      </div>
    </div>
  );
};

export default Task1;
