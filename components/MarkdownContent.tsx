import React from 'react';

interface MarkdownContentProps {
  content: string;
}

/**
 * プロジェクト詳細などで使用する簡易Markdownレンダラー
 * 見出し、リスト、太字をサポート
 */
const MarkdownContent: React.FC<MarkdownContentProps> = ({ content }) => {
  const lines = content.split('\n');

  const renderFormattedText = (text: string) => {
    const parts = text.split('**');
    return parts.map((part, i) => (
      i % 2 === 1 ? <strong key={i} className="font-bold text-slate-900">{part}</strong> : part
    ));
  };

  return (
    <div className="text-[12.5px] leading-relaxed space-y-3 text-slate-800">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        
        // Level 1 Heading (# 概要, # 担当業務 など)
        // スクリーンショットに合わせて「【見出し】」の形式
        // break-after-avoid を指定して直後の内容と切り離されないようにする
        if (line.startsWith('# ')) {
          return (
            <h4 key={index} className="font-black text-slate-800 mt-5 mb-2 text-[12px] flex items-center print:break-after-avoid">
              【{renderFormattedText(line.replace('# ', ''))}】
            </h4>
          );
        }
        
        // Level 2 Heading
        if (line.startsWith('## ')) {
          return (
            <h5 key={index} className="font-bold text-slate-800 mt-3 mb-1 text-[12px] print:break-after-avoid">
              {renderFormattedText(line.replace('## ', ''))}
            </h5>
          );
        }

        // Level 3 Heading (### 担当フェーズ など)
        if (line.startsWith('### ')) {
          return (
            <h6 key={index} className="font-bold text-slate-700 mt-2 mb-1 text-[11px] print:break-after-avoid">
              {renderFormattedText(line.replace('### ', ''))}
            </h6>
          );
        }

        // List items
        if (line.startsWith('- ')) {
          return (
            <div key={index} className="flex ml-2 items-start mb-0.5">
              <span className="mr-2 text-slate-300 mt-0.5">•</span>
              <span className="flex-1 text-slate-600 font-medium">
                {renderFormattedText(line.replace('- ', ''))}
              </span>
            </div>
          );
        }

        // Empty lines
        if (trimmed === '') {
          return <div key={index} className="h-0.5" />;
        }

        // Normal paragraphs
        return <p key={index} className="mb-0.5 pl-1 text-slate-600 font-medium">{renderFormattedText(line)}</p>;
      })}
    </div>
  );
};

export default MarkdownContent;