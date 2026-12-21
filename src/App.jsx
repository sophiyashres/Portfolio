import { useEffect, useRef, useState } from 'react';
import Contact, { ContactLinks, emailDraftHref } from './Contact.jsx';
import Hero from './Hero.jsx';
import Work from './Work.jsx';
import portrait from './assets/sophiya-portrait.jpg';

const contactHref = './contact.html';
const navigation = [
  ['about', 'About'],
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];
const skills = ['UI Design', 'UX Research', 'Prototyping', 'Wireframing'];
const experience = [
  { period: 'Jul — Sep 2026', role: 'UI/UX Intern', company: 'CODEIT' },
  { period: 'Jul — Sep 2026', role: 'Design Team Member', company: 'Solitaire Unlocked' },
  { period: 'Feb — Sep 2025', role: 'Digital Content Creator', company: 'Atriya Creations' },
];

function navigationHref(id, isContactPage) {
  if (id === 'contact') return contactHref;
  return `${isContactPage ? './' : ''}#${id}`;
}

function Header({ isContactPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeFromOutside(event) {
      if (!nav.current.contains(event.target)) setMenuOpen(false);
    }

    document.addEventListener('pointerdown', closeFromOutside);
    return () => document.removeEventListener('pointerdown', closeFromOutside);
  }, [menuOpen]);

  function handleNavKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="nav-wrap">
      <nav ref={nav} className="nav container" aria-label="Main navigation" onKeyDown={handleNavKeyDown}>
        <a className="logo" href={isContactPage ? './' : '#top'} aria-label="Portfolio home" onClick={() => setMenuOpen(false)}>
          SS<span>.</span>
        </a>
        <button
          className="menu-button"
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(open => !open)}
        >
          <span /><span />
        </button>
        <div className={menuOpen ? 'nav-links open' : 'nav-links'} id="nav-links">
          {navigation.map(([id, label]) => (
            <a
              key={id}
              href={navigationHref(id, isContactPage)}
              aria-current={isContactPage && id === 'contact' ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >{label}</a>
          ))}
          <a
            href="./sophiya-shrestha-resume.pdf"
            target="_blank"
            rel="noopener"
            aria-label="Resume (PDF, opens in a new tab)"
            onClick={() => setMenuOpen(false)}
          >Resume</a>
        </div>
      </nav>
    </header>
  );
}

function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="section-heading about-copy">
          <p className="eyebrow"><span /> About me</p>
          <h2 id="about-title">Hi, I’m <span>Sophiya.</span></h2>
          <p>I’m a UI/UX designer and Computer Science student based in Kathmandu, Nepal.</p>
          <p>I enjoy designing user-centered digital experiences, from SaaS products and web applications to mobile interfaces. I focus on turning complex ideas into simple, intuitive, and meaningful designs.</p>
        </div>
        <figure className="about-portrait">
          <img
            className="about-photo"
            src={portrait}
            alt="Sophiya Shrestha"
            width="1206"
            height="1608"
            loading="lazy"
            decoding="async"
          />
          <ul className="about-expertise" aria-label="Design expertise">
            {skills.map(skill => <li key={skill}>{skill}</li>)}
          </ul>
        </figure>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow"><span /> Experience</p>
          <h2>Where I’ve worked.</h2>
        </div>
        <div className="timeline">
          {experience.map(({ period, role, company }) => (
            <article key={company}>
              <time>{period}</time>
              <div><h3>{role}</h3><p>{company}</p></div>
              <span>↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ isContactPage }) {
  return (
    <footer className="site-footer" id={isContactPage ? undefined : 'contact'}>
      <div className="container footer-shell">
        {!isContactPage && (
          <a className="footer-cta" href={emailDraftHref}>
            <h2 className="contact-display">Let’s talk<span>.</span></h2>
            <span className="footer-cta-arrow" aria-hidden="true">↗</span>
          </a>
        )}
        <div className="footer-columns">
          <div className="footer-identity">
            <p className="footer-name">Sophiya Shrestha</p>
            <p>UI/UX Designer · Kathmandu, Nepal</p>
            <ContactLinks />
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              {navigation.map(([id, label]) => (
                <li key={id}><a href={navigationHref(id, isContactPage)}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="footer-links">
            <h2>Find me online</h2>
            <ul>
              <li><a href="https://www.linkedin.com/in/sophiya-shrestha-aa5981316/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
              <li><a href="https://github.com/sophiyashres" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Sophiya Shrestha</p>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

export default function App({ isContactPage }) {
  const main = useRef(null);

  useEffect(() => {
    // Restore direct links after React has mounted their targets.
    const anchor = document.getElementById(window.location.hash.slice(1));
    anchor?.scrollIntoView({ behavior: 'instant' });

    if (!('IntersectionObserver' in window)) return;

    const elements = main.current.querySelectorAll('.section-heading, .project-card, .timeline article');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });

    for (const element of elements) {
      element.classList.add('reveal');
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) element.classList.remove('reveal', 'visible');
    };
  }, []);

  return (
    <>
      <Header isContactPage={isContactPage} />
      <main id="top" ref={main}>
        {isContactPage ? (
          <Contact />
        ) : (
          <>
            <Hero emailDraftHref={emailDraftHref} />
            <About />
            <Work />
            <Experience />
          </>
        )}
      </main>
      <Footer isContactPage={isContactPage} />
    </>
  );
}
