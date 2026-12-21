export interface SkillCategory {
  index: string;
  title: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
}

export interface EducationInfo {
  degree: string;
  period: string;
  gpa: string;
  institution: string;
}
