// Everything personal about the site lives here. Edit this file first.

export const SITE = {
  name: 'Sridevi Kolluri',
  title: 'Engineering Leader/Manager',
  description:
    'Notes on engineering leadership, AI and technology, by Sridevi Kolluri.',
  email: 'skolluri@gmail.com',
  github: 'skolluri-gmail',
  linkedin: 'https://www.linkedin.com/in/sridevikolluri',
  // Your photo lives at public/images/profile.jpg
  photo: '/images/profile.jpg',
  // Put your resume at public/resume.pdf
  resume: '/resume.pdf',
  aboutIntro:
    "I'm an engineering leader who cares about building teams that do great work and ship software people can rely on. I'm especially curious about how AI is changing the way software gets built, and what that means for the people building it. This site is where I share what I'm learning along the way.",
  whyIWrite:
    "Writing helps me think. I write about leading engineering teams, putting AI to work in practice, and the technology decisions behind both. If something here is useful, or you'd like to compare notes, I'd love to hear from you.",
};

// Topics shown on the home page and in the Topics section.
// A topic used in an article but not listed here still gets a page automatically.
export const TOPICS = [
  {
    slug: 'ai',
    name: 'AI',
    description:
      'Practical takes on using AI in real engineering work, beyond the hype.',
  },
  {
    slug: 'leadership',
    name: 'Engineering leadership',
    description:
      'Building teams, growing people, and making decisions under uncertainty.',
  },
  {
    slug: 'technology',
    name: 'Technology',
    description: 'Architecture, tools and trends worth paying attention to.',
  },
];

export const FOCUS = [
  { title: 'Leading teams', text: '[One line on how you build and grow engineering teams.]' },
  { title: 'AI in practice', text: '[One line on how you bring AI into real engineering work.]' },
  { title: 'Technical strategy', text: '[One line on how you connect architecture to business goals.]' },
];

export const EXPERIENCE = [
  { years: '[Years]', role: '[Role], [Company]', text: "[One line on scope and the result you're proudest of.]" },
  { years: '[Years]', role: '[Role], [Company]', text: "[One line on scope and the result you're proudest of.]" },
  { years: '[Years]', role: '[Role], [Company]', text: "[One line on scope and the result you're proudest of.]" },
];

// Prefixes a path with the site's base path so links work on GitHub Pages.
export const withBase = (path: string) =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + path;
