
import React from 'react';
import { ResumeData } from '../types';

interface ResumeViewProps {
  data: ResumeData;
}

// Added missing closing tags and export default statement for ResumeView component.
const ResumeView: React.FC<ResumeViewProps> = ({ data }) => {
  const today = new Date().toLocaleDateString('ja-JP');

  return (
    <div className="a4-page resume-layout shadow-xl border border-gray-100 flex items-stretch p-0 min-h-[297mm] print:min-h-0 bg-white relative">
      {/* Sidebar - Left Column */}
      <aside className="resume-sidebar w-[32%] bg-[#1e293b] text-white p-8 flex flex-col flex-shrink-0 print:h-screen">
        <div className="mb-12">
          <p className="text-[11px] text-slate-400 font-medium mb-1 tracking-[0.2em]">{data.personalInfo.nameKana}</p>
          <h1 className="text-3xl font-bold leading-none mb-3 tracking-tighter">{data.personalInfo.nameKanji}</h1>
          <p className="text-sm text-slate-400 font-bold tracking-widest uppercase">{data.personalInfo.nameEnglish}</p>
        </div>

        <div className="space-y-10">
          {data.areas.sidebar.map((block, bidx) => (
            <section key={bidx}>
              <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-700/50 pb-2 mb-4">
                {block.title}
              </h2>
              <div className="space-y-5 text-sm">
                {block.type === 'list' && block.items?.map((item, iidx) => (
                  <div key={iidx}>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-xs leading-relaxed font-medium">{item.value}</p>
                  </div>
                ))}
                {block.type === 'text' && (
                  <div className="text-xs leading-relaxed opacity-90 whitespace-pre-wrap font-medium">{block.content}</div>
                )}
              </div>
            </section>
          ))}
        </div>
        
        <div className="mt-auto pt-10 text-[10px] text-slate-500 font-medium">
          作成日 {today}
        </div>
      </aside>

      {/* Main Content - Right Column */}
      <main className="resume-main w-[68%] bg-white flex flex-col flex-grow">
        <table className="print-table border-none w-full">
          <thead className="print-header-spacer">
            <tr>
              <td className="print-header-spacer-cell"></td>
            </tr>
          </thead>
          <tbody>
            {data.areas.main.map((block, bidx) => (
              <tr key={bidx} className="block-section">
                <td className="p-10 pb-8 pt-4 first:pt-[25mm] print:first:pt-0">
                  <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-100 pb-3 mb-6 flex items-center">
                    <span className="bg-[#1e293b] text-white w-8 h-8 flex items-center justify-center mr-4 rounded text-xs font-black">
                      {(bidx + 1).toString().padStart(2, '0')}
                    </span>
                    {block.title}
                  </h2>
                  
                  {block.type === 'history' && (
                    <div className="space-y-6">
                      {block.history?.map((item, i) => (
                        <div key={i} className="flex items-baseline mb-4">
                          <div className="w-[210px] flex-shrink-0 text-[13px] font-bold text-slate-400 whitespace-nowrap tracking-tight mr-6">
                            {item.date}
                          </div>
                          <div className="text-[14px] text-slate-900 leading-relaxed font-medium">
                            {item.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {block.type === 'list' && (
                    <div className="grid grid-cols-2 gap-x-8 gap-y-8">
                      {block.items?.map((item, i) => (
                        <div key={i} className="flex flex-col border-l-2 border-slate-100 pl-4 py-0.5">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</span>
                          <span className="text-[13px] font-bold text-slate-900 leading-snug">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {block.type === 'text' && (
                    <div className="text-[14px] leading-loose text-slate-800 whitespace-pre-wrap font-medium">
                      {block.content}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default ResumeView;
