
import React, { useState } from 'react';
import { TaskType } from './types';
import { TASKS } from './constants';
import Task1 from './components/Task1';
import Task2 from './components/Task2';
import Task3 from './components/Task3';
import Header from './components/Header';
import CodeViewer from './components/CodeViewer';

const App: React.FC = () => {
  const [activeTask, setActiveTask] = useState<TaskType>(TaskType.TASK_1);

  const renderTask = () => {
    switch (activeTask) {
      case TaskType.TASK_1:
        return <Task1 />;
      case TaskType.TASK_2:
        return <Task2 />;
      case TaskType.TASK_3:
        return <Task3 />;
      default:
        return <Task1 />;
    }
  };

  const currentTask = TASKS.find(t => t.id === activeTask)!;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Navigation Sidebar */}
          <aside className="w-full lg:w-72 shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-8">
              <div className="p-4 bg-slate-100 border-b border-slate-200">
                <h2 className="font-bold text-slate-800 uppercase tracking-wider text-sm">Вибір завдання</h2>
              </div>
              <nav className="p-2 space-y-1">
                {TASKS.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => setActiveTask(task.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                      activeTask === task.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`w-8 h-8 flex items-center justify-center rounded-full text-xs font-bold ${
                      activeTask === task.id ? 'bg-white/20' : 'bg-slate-200'
                    }`}>
                      {task.id.replace('TASK_', '')}
                    </span>
                    <span className="font-medium">{task.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Task Content Area */}
          <section className="flex-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900 mb-2">{currentTask.title}: {currentTask.description}</h1>
                <p className="text-slate-600"><strong className="text-slate-900 font-semibold">Мета:</strong> {currentTask.objective}</p>
              </div>
              
              <div className="relative border border-slate-100 rounded-lg bg-slate-50 overflow-hidden min-h-[500px] flex flex-col">
                <div className="p-2 bg-slate-200/50 text-[10px] text-slate-500 font-mono flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  </div>
                  <span>Live Preview</span>
                </div>
                <div className="flex-1 overflow-auto bg-white">
                   {renderTask()}
                </div>
              </div>
            </div>

            <CodeViewer taskId={activeTask} />
          </section>
        </div>
      </main>

      <footer className="py-6 border-t border-slate-200 bg-white">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Layout Mastery Hub - Виконано згідно з вимогами Назара Класного Керівника
        </div>
      </footer>
    </div>
  );
};

export default App;
