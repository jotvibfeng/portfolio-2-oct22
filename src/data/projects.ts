export interface Project {
  slug: string;
  title: string;
  teaser: string;
  techStack: string[];
  description: string;
  thumbnail: string;
  image: string;
  imageCaption: string;
  liveUrl: string;
  readmeUrl: string;
  content: string[];
}

export const projects: Project[] = [
  {
    slug: 'css-framework',
    title: 'CSS Framework',
    teaser: 'A custom CSS framework for rapid web development.',
    techStack: ['HTML', 'Tailwind CSS', 'JavaScript'],
    description:
      'This project involves creating a custom CSS framework that simplifies the process of building responsive and visually appealing web pages.',
    thumbnail: '/images/css-framework.jpeg',
    image: '/images/css-framework.jpeg',
    imageCaption: 'Overview of the CSS framework',
    liveUrl: 'https://css-framework-noroff.vercel.app',
    readmeUrl:
      'https://github.com/jotvibfeng/CSS-Framework-Noroff/blob/main/README.md',
    content: [
      'The CSS framework is designed to be lightweight and easy to use.',
      'It includes a set of predefined classes for common UI components.',
      'The framework is fully responsive and works well on all devices.',
    ],
  },
  {
    slug: 'javascript-framework',
    title: 'JavaScript Framework',
    techStack: ['React Next.js', 'TypeScript', 'HTML', 'CSS', 'Vite'],
    teaser:
      'A custom JavaScript framework for building dynamic web applications.',
    description:
      'This project involves creating a custom JavaScript framework that simplifies the process of building dynamic and interactive web applications.',
    thumbnail: '/images/js-framework.jpeg',
    image: '/images/js-framework.jpeg',
    imageCaption: 'Overview of the JavaScript framework',
    liveUrl: 'https://jsfw-2025-v1-joakim-jsfw-1.vercel.app',
    readmeUrl:
      'https://github.com/NoroffFEU/jsfw-2025-v1-joakim-jsfw-1/blob/main/README.md',
    content: [
      'The JavaScript framework is designed to be modular and easy to extend.',
      'It includes a set of utilities for common tasks such as DOM manipulation and event handling.',
      'The framework is optimized for performance and works well across different browsers.',
    ],
  },
  {
    slug: 'semester-project-2',
    title: 'Semester Project 2',
    techStack: [
      'Tanstack React Query',
      'TypeScript',
      'HTML',
      'Tailwind CSS',
      'Vite',
    ],
    teaser: 'A comprehensive project developed during the semester.',
    description:
      'This project showcases the skills and knowledge acquired throughout the semester, combining various technologies and methodologies.',
    thumbnail: '/images/auction-house.jpeg',
    image: '/images/auction-house.jpeg',
    imageCaption: 'Overview of the semester project',
    liveUrl: 'https://semster-project-auction-house-9pgf.vercel.app',
    readmeUrl:
      'https://github.com/jotvibfeng/Semster-Project-Auction-House/blob/main/README.md',
    content: [
      'The semester project integrates multiple technologies learned during the course.',
      'It demonstrates the ability to design, develop, and deploy a complete web application.',
      'The project emphasizes best practices in coding, testing, and documentation.',
    ],
  },
];
