import { useState } from 'react';
import { Contact } from './components/Contact';
import { Sheet } from './components/Sheet';
import { Skills } from './components/Skills';
import { Work } from './components/Work';
import { contact, education, profile, roles, type Skill } from './content';
import { useTheme } from './hooks';

const base = import.meta.env.BASE_URL;
const resumeUrl = `${base}resume.html`;

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const TOTAL_SHEETS = 7;

function Photo() {
  const [missing, setMissing] = useState(false);
  if (!profile.photo || missing) return null;
  return (
    <img
      className="photo"
      src={`${base}${profile.photo}`}
      alt={`Portrait of ${profile.name}`}
      width={144}
      height={144}
      onError={() => setMissing(true)}
    />
  );
}

export function App() {
  const { theme, toggle } = useTheme();
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const evidenceIds = new Set(selectedSkill?.evidence ?? []);
  const facts = profile.noticePeriod
    ? [...profile.facts, { label: 'Notice Period', value: profile.noticePeriod }]
    : profile.facts;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to Content
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="site-name" href="#top">
            {profile.name}
          </a>
          <nav className="site-nav" aria-label="Sections">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.label}
              </a>
            ))}
            <a className="nav-cta" href={resumeUrl}>
              Résumé
            </a>
          </nav>
          <button type="button" className="theme-toggle" onClick={toggle}>
            {theme === 'dark' ? 'Light Theme' : 'Dark Theme'}
          </button>
        </div>
      </header>

      <main id="main" className="page">
        <section id="top" className="sheet hero" aria-labelledby="intro-title">
          <div className="sheet-body">
            {profile.status && <p className="status">{profile.status}</p>}
            <p className="label">Sheet 01 of 0{TOTAL_SHEETS} · {profile.headline}</p>
            <h1 id="intro-title">{profile.name}</h1>
            <p className="hero-lead">{profile.lead}</p>
            <div className="actions">
              <a className="button button-primary" href={resumeUrl}>
                View and Download Résumé
              </a>
              {contact.email && (
                <a className="button button-secondary" href={`mailto:${contact.email}`}>
                  Email Me
                </a>
              )}
            </div>
            <dl className="facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="label">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Sheet id="work" number={2} total={TOTAL_SHEETS} title="Selected Work" note="Systems and Results">
          <Work />
        </Sheet>

        <Sheet id="experience" number={3} total={TOTAL_SHEETS} title="Experience" note="2019 to Present">
          {roles.map((role) => (
            <article key={role.company} className="role">
              <div className="role-head">
                <h3>{role.company}</h3>
                <span className="pill">{role.period}</span>
              </div>
              <p className="role-meta">
                {[role.title, role.location, `${role.domain} Domain`].filter(Boolean).join(' · ')}
              </p>
              <ul className="statements">
                {role.statements.map((statement) => (
                  <li
                    key={statement.id}
                    id={`statement-${statement.id}`}
                    className={evidenceIds.has(statement.id) ? 'is-evidence' : undefined}
                  >
                    {statement.text}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Sheet>

        <Sheet id="skills" number={4} total={TOTAL_SHEETS} title="Skills" note="Linked to Evidence">
          <Skills selected={selectedSkill} onSelect={setSelectedSkill} />
        </Sheet>

        <Sheet id="about" number={5} total={TOTAL_SHEETS} title="About" note="How I Work">
          <div className="about">
            <div className="about-text">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Photo />
          </div>
        </Sheet>

        <Sheet id="education" number={6} total={TOTAL_SHEETS} title="Education" note="Qualification">
          <div className="education">
            {education.map((item) => (
              <div key={item.qualification}>
                <h3>{item.qualification}</h3>
                <p className="role-meta">
                  {item.institution} · {item.period}
                </p>
              </div>
            ))}
          </div>
        </Sheet>

        <Sheet id="contact" number={7} total={TOTAL_SHEETS} title="Contact" note="Get in Touch">
          <Contact />
        </Sheet>
      </main>

      <footer className="site-footer">
        <p>
          {profile.name} · {profile.headline}
        </p>
      </footer>
    </>
  );
}
