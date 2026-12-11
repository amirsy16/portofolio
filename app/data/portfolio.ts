import { PersonalInfo, StackProductionEntry, StackWorkingGroup, Project, Education } from '@/app/lib/types';

export const personalInfo: PersonalInfo = {
  name: 'Amir Syofian',
  role: 'Full Stack Developer',
  tagline: '',
  description:
    `I'm a Fullstack Web Developer focused on building reliable, scalable web applications that support real business operations.\n\nI specialize in financial management systems and clean, maintainable code, delivering solutions that are secure, efficient, and built to scale.`,
  email: 'Amirsyofian2@gmail.com',
  location: 'Jambi, Indonesia',
  avatar: '/profil.jpg',
  education: [
    {
      id: '1',
      degree: "Bachelor's Degree",
      major: 'Information Systems',
      institution: 'Universitas Jambi',
      period: '2022 - 2026',
      logo: '/unja.png',
    },
  ] as Education[],
  socials: [
    { name: 'GitHub', url: 'https://github.com/amirsy16', icon: 'Github' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/amirsyofian', icon: 'Linkedin' },
    { name: 'Email', url: 'mailto:Amirsyofian2@gmail.com', icon: 'Mail' },
    { name: 'Instagram', url: 'https://www.instagram.com/amirsyfn', icon: 'Instagram' },
  ],
  experience: [
    {
      id: '1',
      title: 'Full Stack Developer',
      company: 'Lembaga Amil Zakat Insan Madani Jambi',
      period: 'March 2025 - Present',
      description: 'Developing and maintaining internal financial management system for zakat and donation operations, streamlining administrative workflows and financial reporting processes.',
      current: true,
      role: 'Project Manager · Full Stack Developer · Solo Maintainer',
      story: `Proyek ini bermula dari mata kuliah Proyek Pembangunan Sistem Informasi (PPSI), di mana kelompok kami mendapatkan mitra nyata: Lembaga Amil Zakat Insan Madani Jambi.\n\nSaya dipercaya sebagai Project Manager sekaligus satu-satunya Full Stack Developer di kelompok. Saya merancang arsitektur sistem, membangun seluruh fitur dari nol, dan menjadi satu-satunya yang bertanggung jawab atas maintenance website hingga saat ini.\n\nSistem yang dibangun mencakup manajemen transaksi zakat & donasi, laporan keuangan otomatis, manajemen donatur, dan alur administrasi internal lembaga semuanya dibangun agar aman, efisien, dan mudah dioperasikan oleh staf lembaga.`,
      tags: ['Laravel', 'Filament', 'MySQL', 'PHP', 'Tailwind CSS', 'Livewire'],
      gallery: [
        '/madani/WhatsApp%20Image%202026-03-05%20at%2012.26.32%20AM.jpeg',
        '/madani/WhatsApp%20Image%202026-03-05%20at%2012.26.32%20AM%20(1).jpeg',
        '/madani/WhatsApp%20Image%202026-03-05%20at%2012.26.32%20AM%20(2).jpeg',
        '/madani/WhatsApp%20Image%202026-03-05%20at%2012.26.33%20AM.jpeg',
        '/madani/WhatsApp%20Image%202026-03-05%20at%2012.26.33%20AM%20(1).jpeg',
        '/madani/WhatsApp%20Image%202026-03-05%20at%2012.26.33%20AM%20(2).jpeg',
        '/madani/WhatsApp%20Image%202026-03-05%20at%2012.26.33%20AM%20(3).jpeg',
      ],
    },
    {
      id: '2',
      title: 'Full Stack Developer Intern',
      company: 'Polda Jambi - TIK Division',
      period: 'August 2025 - October 2025',
      description: 'Developed prototype website for managing communication equipment inventory and network infrastructure, improving asset tracking and operational efficiency.',
      current: false,
    },
  ],
};

// Stack section data. `stackProduction` lists only tools with shipped work
// behind them; every note points at a real build from `projects` or
// `experience`. `stackWorking` is the owner's own list for tools that have
// no shipped build yet, so nothing in the section is a bare claim.
export const stackProduction: StackProductionEntry[] = [
  {
    name: 'Laravel',
    note: 'Zakat and donation finance system for LAZ Insan Madani Jambi, solo-built and maintained since March 2025',
  },
  {
    name: 'Filament',
    note: 'Admin panel of the same system, built for lembaga staff to operate',
  },
  {
    name: 'MySQL',
    note: 'Datastore behind that system\'s transactions and financial reports',
  },
  {
    name: 'PHP',
    note: 'Backend language under the Laravel build',
  },
  {
    name: 'Livewire',
    note: 'Interactive forms and tables inside the zakat system',
  },
  {
    name: 'React',
    note: 'Razor Districts barbershop booking site',
  },
  {
    name: 'Next.js',
    note: 'This portfolio, statically prerendered and deployed on Vercel',
  },
  {
    name: 'TypeScript',
    note: 'Razor Districts and this portfolio',
  },
  {
    name: 'Tailwind CSS',
    note: 'Styling layer of every shipped build above',
  },
];

export const stackWorking: StackWorkingGroup[] = [
  {
    category: 'Frontend',
    items: ['JavaScript', 'HTML/CSS', 'Redux', 'React Query'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'REST API', 'GraphQL', 'Auth (JWT)'],
  },
  {
    category: 'Tools & Others',
    items: ['Git & GitHub', 'Docker', 'VS Code', 'Figma', 'Vercel', 'AWS', 'Linux', 'Agile/Scrum'],
  },
];

export const projects: Project[] = [
  {
    id: '0',
    title: 'Personal Portfolio Website',
    description:
      'My personal portfolio website featuring a modern, responsive design with dark mode support, built to showcase my projects and skills.',
    longDescription:
      'A personal portfolio website designed to professionally display my work, skills, and experience. Built with Next.js 14 and Tailwind CSS, it features a clean, modern interface with full dark mode support, smooth animations, and a responsive layout that looks great on all devices.',
    image: '/mylogo.png',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    featured: true,
  },
  {
    id: '1',
    title: 'Web Sistem Manajemen Pengelolaan Keuangan Zakat dan Donasi',
    description:
      'Financial management system for zakat and donation operations at Lembaga Amil Zakat Insan Madani Jambi',
    longDescription:
      'Comprehensive financial management system designed to streamline zakat and donation operations, featuring transaction tracking, financial reporting, donor management, and administrative workflows for efficient fund management and transparency.',
    video: '/IM.mp4',
    techStack: ['Laravel', 'Filament', 'MySQL', 'PHP', 'Tailwind CSS', 'Livewire'],
    featured: true,
  },
  {
    id: '3',
    title: 'Razor Districts - Barbershop Booking Site',
    description:
      'Editorial-style landing page and seat booking flow for a modern barbershop in Ngawi',
    longDescription:
      'A design showcase site for a modern barbershop, built around a bold neo-brutalist layout with sticker-style cards, chunky type, and a warm grid background. The page walks visitors through advantages, services and pricing, a gallery, location details, and a seat-booking form that reserves a chair for 15 minutes. Built with React and Vite for fast loads, styled with Tailwind CSS and shadcn/ui components.',
    image: '/razor.png',
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Vercel'],
    liveUrl: 'https://razor-district.vercel.app',
    featured: true,
  },
];

