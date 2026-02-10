
import React from 'react';

/**
 * Завдання 3. Макет у 3 колонки
 * 1. Ліве меню, контент, правий блок.
 * 2. Використати: display: flex; gap: 20px;
 * 3. Кожна колонка повинна бути різного кольору, висотою не менше 300px.
 */
const Task3: React.FC = () => {
  return (
    <div className="p-6 bg-slate-50 min-h-full">
      <div className="flex flex-col md:flex-row gap-5" style={{ minHeight: '300px' }}>
        {/* Left Menu */}
        <div className="flex-none w-full md:w-64 bg-amber-400 rounded-xl p-4 shadow-sm border-b-4 border-amber-500 flex flex-col gap-4">
          <div className="font-bold text-amber-900 border-b border-amber-500/30 pb-2">Ліве меню</div>
          <div className="space-y-2">
            <div className="h-2 w-full bg-amber-900/10 rounded"></div>
            <div className="h-2 w-3/4 bg-amber-900/10 rounded"></div>
            <div className="h-2 w-5/6 bg-amber-900/10 rounded"></div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-sky-400 rounded-xl p-6 shadow-sm border-b-4 border-sky-500 flex flex-col items-center justify-center text-center">
          <div className="font-black text-sky-900 text-3xl mb-2">ОСНОВНИЙ КОНТЕНТ</div>
          <p className="text-sky-900/70 max-w-md">Тут розміщується головна інформація вашого веб-сайту. Використовується Flexbox для гнучкого розподілу простору.</p>
        </div>

        {/* Right Block */}
        <div className="flex-none w-full md:w-56 bg-purple-400 rounded-xl p-4 shadow-sm border-b-4 border-purple-500 flex flex-col justify-end">
          <div className="space-y-2 mb-4">
            <div className="h-8 w-full bg-purple-900/10 rounded-lg"></div>
            <div className="h-8 w-full bg-purple-900/10 rounded-lg"></div>
          </div>
          <div className="font-bold text-purple-900 text-right">Правий блок</div>
        </div>
      </div>
    </div>
  );
};

export default Task3;
