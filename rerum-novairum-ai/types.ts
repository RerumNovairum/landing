
export enum Language {
  FR = 'FR',
  EN = 'EN',
  ES = 'ES',
  IT = 'IT',
  PT = 'PT',
  DE = 'DE',
}

export type Section = {
  id?: string;
  title: string;
  content: string | string[];
  link?: {
    text: string;
    url: string;
  };
};

export type Translations = {
  nav: {
    inspiration: string;
    about: string;
    project: string;
  };
  topBanner: string;
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  quote: {
    author: string;
    text: string;
  };
  sections: Section[];
  partners: {
    title: string;
  };
  form: {
    title: string;
  };
  footer: {
    mission: {
      title: string;
      text: string;
    };
    contact: {
      title: string;
      text: string;
    };
  };
};