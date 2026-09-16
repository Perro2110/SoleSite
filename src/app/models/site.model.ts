export interface EcosystemPackage {
  name: string;
  description: string;
  githubLink: string;
  isCore: boolean;
}

export interface CodeExample {
  title: string;
  description: string;
  code: string;
}

export interface LessonSection {
  title: string;
  description: string;
  code: string;
}

export interface Lesson {
  title: string;
  description: string;
  sections: LessonSection[];
}
