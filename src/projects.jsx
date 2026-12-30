import pomocatCover from './assets/pomocat-cover.png';
import solitaireCover from './assets/solitaire-unlocked.png';
import remitflowCover from './assets/remitflow-cover.webp';
import landingCover from './assets/landing-pages-cover.webp';
import hospifloCover from './assets/hospiflo-cover.webp';
import paletteCover from './assets/pofpalette-cover.webp';
import dotmCover from './assets/dotm-cover.webp';
import newsCover from './assets/nayanews-cover.webp';

export const projects = [
  {
    slug: 'pomocat',
    title: 'PomoCat',
    category: 'Responsive Web Design · Frontend Development & Deployment',
    description: 'A Pomodoro timer with a pixel-art cat to keep you company through focus sessions and breaks.',
    url: 'https://pomocat-lac.vercel.app/',
    linkLabel: 'Visit PomoCat',
    cover: pomocatCover,
    alt: 'PomoCat’s pixel-art room and countdown timer on a laptop, phone, and tablet',
  },
  {
    slug: 'solitaire-unlocked',
    title: 'Solitaire Unlocked',
    category: 'Mobile Game Design',
    description: 'I was part of the design team for Solitaire Unlocked, a mobile card game where players can compare scores with friends and compete on a global leaderboard.',
    url: 'https://www.solitaireunlocked.com/',
    linkLabel: 'Visit game website',
    cover: solitaireCover,
    alt: 'Solitaire Unlocked on three phones showing the download screen, card layout, and global leaderboard',
  },
  {
    slug: 'remitflow',
    title: 'RemitFlow',
    category: 'Mobile Design · UX Research',
    description: 'A fintech app designed to make sending money from Australia to Nepal simpler and more transparent.',
    cover: remitflowCover,
    alt: 'RemitFlow screens for the home dashboard, sending money, and transaction history',
  },
  {
    slug: 'landing-pages',
    title: 'Landing Page Designs',
    category: 'Web Design',
    description: 'A collection of landing pages for flight booking, restaurant management, podcast editing, and food ordering.',
    cover: landingCover,
    alt: 'SkyBook flight booking landing page displayed on a laptop',
  },
  {
    slug: 'hospiflo',
    title: 'Hospiflo',
    category: 'Healthcare SaaS · Dashboard Design',
    description: 'Hospiflo is a hospital management platform designed to simplify daily hospital operations through a centralized dashboard.',
    cover: hospifloCover,
    alt: 'Hospiflo dashboard on a laptop showing hospital activity, bed occupancy, pharmacy stock, and revenue',
  },
  {
    slug: 'palette',
    title: 'Art Supply E-Commerce Mobile App Design',
    category: 'Mobile Design',
    description: 'An art supply shopping app that lets customers browse products, check out, and track delivery.',
    cover: paletteCover,
    alt: 'POFPALETTE app screens showing the shop, payment, and delivery tracking',
  },
  {
    slug: 'dotm',
    title: 'DOTM Redesign',
    category: 'UX Research',
    description: 'A desktop redesign concept for Nepal’s Department of Transport Management, focused on making services, transport fares, and printed licence updates easier to find.',
    cover: dotmCover,
    alt: 'Redesigned Department of Transport Management homepage displayed on a laptop',
  },
  {
    slug: 'news',
    title: 'News App Mobile Design',
    category: 'Mobile Design',
    description: 'NayaNews is a mobile app for discovering, reading, and saving stories, with browsing and search by topic.',
    cover: newsCover,
    alt: 'NayaNews app screens showing an article, a news feed, and topic discovery',
  },
];

export function ProjectArt({ project }) {
  return (
    <div className="project-art">
      <img className="project-visual" src={project.cover} alt={project.alt} loading="lazy" decoding="async" />
      <span className="project-cover-title" aria-hidden="true">{project.title}</span>
    </div>
  );
}
