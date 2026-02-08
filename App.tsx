
import React, { useState, useMemo } from 'react';
import ResumeView from './components/ResumeView';
import CVView from './components/CVView';
import { resumeMarkdown } from './content/resume.md.ts';
import { cvMarkdown } from './content/cv.md.ts';
import { parseMarkdownToData } from './utils/markdownParser';

const App: React.FC = () => {
  const [view, setView] = useState<'resume' | 'cv'>('resume');

  // 個人編集用ファイル (resume.md.ts / cv.md.ts) からデータを生成
  const resumeData = useMemo(() => parseMarkdownToData(resumeMarkdown), []);
  const cvData = useMemo(() => parseMarkdownToData(cvMarkdown), []);

  const handlePrint = () => {
    try {
      window.focus();
      if (typeof window.print === 'function') {
        window.print();
      } else {
        throw new Error("window.print is not a function");
      }
    } catch (error) {
      console.error("Print error:", error);
      alert("印刷ダイアログを起動できませんでした。ブラウザの設定をご確認ください。");
    }
  };

  return (
    <div className="min-h-screen">
      <nav className="no-print sticky top-0 bg-white border-b z-50 px-4 py-2 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-4">
          <span className="font-bold text-lg text-slate-800 hidden sm:inline">Resume Generator</span>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setView('resume')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                view === 'resume' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              履歴書
            </button>
            <button
              type="button"
              onClick={() => setView('cv')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                view === 'cv' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              職務経歴書
            </button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <p className="text-xs text-slate-500 mr-4 italic hidden md:block">
            Tip: Edit content/resume.md.ts to customize
          </p>
          <button
            type="button"
            onClick={handlePrint}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-bold flex items-center space-x-2 shadow-sm active:scale-95 transition-transform"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>印刷 / PDF保存</span>
          </button>
        </div>
      </nav>

      <main className="py-8 bg-slate-50 min-h-[calc(100vh-64px)] overflow-x-auto print:bg-white print:p-0">
        <div className="flex justify-center print:block">
          {view === 'resume' ? (
            <ResumeView data={resumeData} />
          ) : (
            <CVView data={cvData} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
