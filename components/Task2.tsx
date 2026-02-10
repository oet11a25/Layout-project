
import React from 'react';

/**
 * Завдання 2. Контейнер шириною 80% і центроване розташування
 * 1. Контейнер .container шириною 80% екрану.
 * 2. Вирівнювання по центру за допомогою margin: 0 auto та max-width: 1200px.
 * 3. Усередині — 4 однакові div-блоки з відступами (padding) і рамками.
 */
const Task2: React.FC = () => {
  return (
    <div className="py-8 bg-slate-100 min-h-full">
      <div 
        className="container mx-auto bg-white p-6 shadow-xl rounded-2xl border border-slate-200" 
        style={{ width: '80%', maxWidth: '1200px' }}
      >
        <h3 className="text-center font-bold text-slate-800 mb-6 uppercase text-sm tracking-widest">Centered Container (80% / 1200px)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i} 
              className="p-6 border-2 border-dashed border-blue-400 rounded-xl bg-blue-50 text-blue-700 font-semibold text-center transition-all hover:border-solid hover:bg-blue-100"
            >
              Block {i}
              <div className="mt-2 text-[10px] text-blue-500 font-mono">padding: 1.5rem</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Task2;
