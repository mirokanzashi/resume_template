import React from 'react';
import { ResumeData } from '../types';
import MarkdownContent from './MarkdownContent';

interface CVViewProps {
  data: ResumeData;
}

const CVView: React.FC<CVViewProps> = ({ data }) => {
  return (
    <div className="a4-page cv-layout shadow-xl border border-gray-100 bg-white min-h-[297mm] overflow-visible">
      <table className="print-table border-none w-full">
        <thead className="print-header-spacer">
          <tr>
            <td className="print-header-spacer-cell"></td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-[12mm] pt-[15mm] px-[15mm] print:pt-0">
              {/* Header Area */}
              <div className="flex justify-between items-end border-b-2 border-slate-800 pb-2 mb-6">
                <div>
                  <h1 className="text-[28px] font-black text-slate-900 tracking-tight mb-2">
                    {data.title || '職務経歴書'}
                  </h1>
                  <div className="flex flex-col">
                    <div className="flex space-x-2 text-[10px] text-slate-400 font-bold tracking-widest mb-0.5">
                      <span>{data.personalInfo.nameKana.split(' ')[0]}</span>
                      <span>{data.personalInfo.nameKana.split(' ')[1]}</span>
                    </div>
                    <h2 className="text-[26px] font-black text-slate-800 flex items-center leading-none">
                      {data.personalInfo.nameKanji.split(' ').map((n, i) => (
                        <span key={i} className={i > 0 ? "ml-2" : ""}>{n}</span>
                      ))}
                      <span className="text-slate-200 font-light mx-4">/</span>
                      <span className="text-lg font-bold text-slate-400 uppercase tracking-widest">{data.personalInfo.nameEnglish}</span>
                    </h2>
                  </div>
                </div>
                <div className="text-right pb-1">
                  <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">
                    {new Date().toLocaleDateString('ja-JP')} 現在
                  </p>
                </div>
              </div>

              {/* Main Blocks */}
              <div className="space-y-6">
                {data.areas.main.map((block, bidx) => (
                  <section key={bidx} className="block-section">
                    <div className="flex items-center mb-4 section-title">
                      <h2 className="text-[10px] font-black text-white bg-slate-800 px-3 py-1.5 rounded tracking-[0.1em] mr-4 shrink-0 uppercase">
                        {block.title}
                      </h2>
                      <div className="h-[1px] bg-slate-100 flex-grow"></div>
                    </div>

                    <div className="px-1">
                      {block.type === 'projects' && (
                        <div className="space-y-6">
                          {block.projects?.map((project, pidx) => (
                            <div key={pidx} className="project-block border-l-2 border-slate-50 pl-7 relative">
                              <div className="absolute -left-[5px] top-2.5 w-2 h-2 rounded-full bg-slate-200"></div>
                              
                              <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-2">
                                <div className="flex-1">
                                  {project.companyName && <p className="text-[10px] font-bold text-slate-300 tracking-wider mb-0.5">{project.companyName}</p>}
                                  <h3 className="text-[17px] font-black text-slate-800 tracking-tight leading-tight">{project.projectName}</h3>
                                </div>
                                {project.period && (
                                  <div className="flex-shrink-0">
                                    <span className="text-[10px] font-bold text-slate-500 bg-slate-50 border border-slate-100 px-3 py-1 rounded-sm tracking-tighter whitespace-nowrap">{project.period}</span>
                                  </div>
                                )}
                              </div>
                              <div className="bg-transparent pl-1">
                                <MarkdownContent content={project.description} />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {block.type === 'text' && (
                        <div className="text-sm leading-relaxed text-slate-800 whitespace-pre-wrap font-medium">
                          <MarkdownContent content={block.content || ''} />
                        </div>
                      )}

                      {block.type === 'list' && (
                        <ul className="grid grid-cols-1 gap-y-2">
                          {block.items?.map((item, iidx) => (
                            <li key={iidx} className="flex text-sm items-start border-b border-slate-50 pb-1.5">
                              <span className="font-bold mr-4 text-slate-400 min-w-[7rem] shrink-0 text-[10px] uppercase tracking-widest mt-1">{item.label}</span>
                              <span className="text-slate-800 font-medium">{item.value}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                ))}
              </div>

              {/* Footer Area - mt-10 から mt-6 に縮小してページのオーバーフローを防止 */}
              <div className="mt-6 pt-6 text-center border-t border-slate-50 pb-4">
                <p className="text-[10px] font-black text-slate-200 uppercase tracking-[2em] ml-[2em]">以上</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CVView;