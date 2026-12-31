import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { contact, education, profile, roles, skillGroups } from './content';
import { telHref } from './lib/contact';
import './theme.css';
import './styles.css';

function ResumePage() {
  return (
    <main className="resume">
      <div className="resume-toolbar no-print">
        <button type="button" className="button button-primary" onClick={() => window.print()}>
          Print or Save as PDF
        </button>
        <a href={import.meta.env.BASE_URL}>Back to the Portfolio</a>
      </div>

      <h1>{profile.name}</h1>
      <p className="resume-contact">
        {profile.headline}
        {profile.noticePeriod && ` · Notice Period: ${profile.noticePeriod}`}
        {contact.email && (
          <>
            {' · '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </>
        )}
        {contact.phone && (
          <>
            {' · '}
            <a href={telHref(contact.phone)}>{contact.phone}</a>
          </>
        )}
      </p>

      <h2>Summary</h2>
      <p>{profile.lead}</p>

      <h2>Skills</h2>
      <dl className="resume-skills">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            <dd>{group.skills.map((skill) => skill.name).join(', ')}</dd>
          </div>
        ))}
      </dl>

      <h2>Experience</h2>
      {roles.map((role) => (
        <section key={role.company} className="resume-role">
          <h3>
            {role.company}, {role.location}
          </h3>
          <p className="resume-contact">
            {[role.title, role.period, `${role.domain} Domain`].filter(Boolean).join(' · ')}
          </p>
          <ul>
            {role.statements.map((statement) => (
              <li key={statement.id}>{statement.text}</li>
            ))}
          </ul>
        </section>
      ))}

      <h2>Education</h2>
      {education.map((item) => (
        <p key={item.qualification}>
          <strong>{item.qualification}</strong>, {item.institution} · {item.period}
        </p>
      ))}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResumePage />
  </StrictMode>,
);
