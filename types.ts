
export interface SectionItem {
  label: string;
  value: string;
}

export interface DynamicBlock {
  title: string;
  type: 'list' | 'text' | 'history' | 'projects';
  items?: SectionItem[];
  content?: string;
  history?: { date: string; description: string; type?: string }[];
  projects?: WorkProject[];
}

export interface WorkProject {
  companyName: string;
  projectName: string;
  period: string;
  description: string;
}

export interface PersonalInfo {
  nameKanji: string;
  nameKana: string;
  nameEnglish: string;
  birthday?: string;
  gender?: string;
  email?: string;
  phone?: string;
  address?: string;
  workEligibility?: string;
}

export interface ResumeData {
  title: string;
  personalInfo: PersonalInfo;
  areas: {
    sidebar: DynamicBlock[];
    main: DynamicBlock[];
  };
}
