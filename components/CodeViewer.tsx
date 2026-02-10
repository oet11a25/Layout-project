
import React from 'react';
import { TaskType } from '../types';

interface CodeViewerProps {
  taskId: TaskType;
}

const CodeViewer: React.FC<CodeViewerProps> = ({ taskId }) => {
  const getCode = () => {
    switch (taskId) {
      case TaskType.TASK_1:
        return {
          html: `<div class="wrapper">\n  <div class="box1">Box 1</div>\n  <div class="box2">Box 2</div>\n  <div class="box3">Box 3</div>\n</div>`,
          css: `.wrapper {\n  padding: 1rem;\n}\n.box1, .box2, .box3 {\n  min-height: 150px;\n  margin-bottom: 1rem;\n}\n.box1 { background: indigo; }\n.box2 { background: emerald; }\n.box3 { background: rose; }`
        };
      case TaskType.TASK_2:
        return {
          html: `<div class="container">\n  <div class="block">Block 1</div>\n  <div class="block">Block 2</div>\n  <div class="block">Block 3</div>\n  <div class="block">Block 4</div>\n</div>`,
          css: `.container {\n  width: 80%;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 1.5rem;\n  border: 1px solid #ddd;\n}\n.block {\n  padding: 1.5rem;\n  border: 2px dashed blue;\n}`
        };
      case TaskType.TASK_3:
        return {
          html: `<div class="layout">\n  <div class="menu">Ліве меню</div>\n  <div class="content">Контент</div>\n  <div class="aside">Правий блок</div>\n</div>`,
          css: `.layout {\n  display: flex;\n  gap: 20px;\n  min-height: 300px;\n}\n.menu { background: amber; width: 250px; }\n.content { background: sky; flex: 1; }\n.aside { background: purple; width: 200px; }`
        };
      default:
        return { html: '', css: '' };
    }
  };

  const { html, css } = getCode();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-slate-900 rounded-xl p-4 overflow-hidden border border-slate-700 shadow-lg">
        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2 border-b border-slate-800 pb-2">HTML Structure</div>
        <pre className="text-blue-300 text-xs font-mono overflow-auto leading-relaxed">
          {html}
        </pre>
      </div>
      <div className="bg-slate-900 rounded-xl p-4 overflow-hidden border border-slate-700 shadow-lg">
        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2 border-b border-slate-800 pb-2">CSS (Styling Logic)</div>
        <pre className="text-pink-300 text-xs font-mono overflow-auto leading-relaxed">
          {css}
        </pre>
      </div>
    </div>
  );
};

export default CodeViewer;
