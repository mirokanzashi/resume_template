
import { ResumeData, DynamicBlock, WorkProject, SectionItem } from '../types';

export const parseMarkdownToData = (md: string): ResumeData => {
  const lines = md.split('\n');
  const data: ResumeData = {
    title: '',
    personalInfo: { nameKanji: '', nameKana: '', nameEnglish: '' },
    areas: { sidebar: [], main: [] }
  };

  let currentArea: 'sidebar' | 'main' | null = null;
  let currentBlock: DynamicBlock | null = null;
  let blockLines: string[] = [];

  const flushBlock = () => {
    if (!currentBlock || !currentArea) return;

    const content = blockLines.join('\n').trim();
    
    // プロファイルブロックから基本情報を抽出
    const isProfileBlock = currentBlock.title.includes('プロファイル') || currentBlock.title.includes('基本情報');
    
    if (isProfileBlock) {
      const items = parseItems(blockLines);
      data.personalInfo.nameKanji = items.find(i => i.label === '氏名')?.value || '';
      data.personalInfo.nameKana = items.find(i => i.label === 'カナ')?.value || '';
      data.personalInfo.nameEnglish = items.find(i => i.label === '英語')?.value || '';
    }

    if (currentBlock.title === '職務経歴詳細') {
      currentBlock.type = 'projects';
      currentBlock.projects = parseProjects(blockLines);
    } else if (blockLines.some(l => l.trim().startsWith('- '))) {
      if (currentBlock.title.includes('学歴') || currentBlock.title.includes('職歴')) {
        currentBlock.type = 'history';
        currentBlock.history = parseHistory(blockLines);
      } else {
        currentBlock.type = 'list';
        let items = parseItems(blockLines);
        // 重複表示を避けるため、特定の項目を除外
        if (isProfileBlock) {
          items = items.filter(item => !['氏名', 'カナ', '英語'].includes(item.label));
        }
        currentBlock.items = items;
      }
    } else {
      currentBlock.type = 'text';
      currentBlock.content = content;
    }

    // アイテムが空になったリストブロック（名前のみのプロファイル等）は、
    // タイトルだけ残るのを避けるために内容がある場合のみ追加するか、
    // あるいは常に表示するか検討が必要ですが、ここでは常に表示し、
    // 空の場合はCSS等で調整される前提とします。
    data.areas[currentArea].push(currentBlock);
    blockLines = [];
  };

  for (let line of lines) {
    if (line.startsWith('# ')) {
      data.title = line.replace('# ', '').trim();
    } else if (line.startsWith('## ')) {
      flushBlock();
      const areaName = line.replace('## ', '').trim().toLowerCase();
      if (areaName === 'sidebar' || areaName === 'サイドバー') currentArea = 'sidebar';
      else currentArea = 'main';
      currentBlock = null;
    } else if (line.startsWith('### ')) {
      flushBlock();
      currentBlock = { title: line.replace('### ', '').trim(), type: 'text' };
    } else if (currentBlock) {
      blockLines.push(line);
    }
  }
  flushBlock();

  return data;
};

const parseItems = (lines: string[]): SectionItem[] => {
  return lines
    .filter(l => l.trim().startsWith('- '))
    .map(l => {
      const content = l.trim().replace('- ', '');
      const sepIndex = content.indexOf(':');
      if (sepIndex === -1) return { label: '', value: content };
      return {
        label: content.substring(0, sepIndex).trim(),
        value: content.substring(sepIndex + 1).trim()
      };
    });
};

const parseHistory = (lines: string[]): { date: string; description: string }[] => {
  return parseItems(lines).map(item => ({
    date: item.label,
    description: item.value
  }));
};

const parseProjects = (lines: string[]): WorkProject[] => {
  const projects: WorkProject[] = [];
  let current: Partial<WorkProject> | null = null;

  for (const line of lines) {
    if (line.trim().startsWith('#### ')) {
      if (current) projects.push(current as WorkProject);
      const titleLine = line.replace('#### ', '').trim();
      const match = titleLine.match(/\[(.*?)\] (.*?) \| (.*)/);
      if (match) {
        current = { period: match[1], companyName: match[2], projectName: match[3], description: '' };
      } else {
        current = { projectName: titleLine, description: '' };
      }
    } else if (line.trim() === '---') {
      if (current) projects.push(current as WorkProject);
      current = null;
    } else if (current) {
      current.description += line + '\n';
    }
  }
  if (current) projects.push(current as WorkProject);
  return projects;
};
