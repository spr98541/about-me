import { useState } from 'react';
import { practices, projects, speedupNote, speedups, type Project } from '../content';
import { useInView } from '../hooks';
import { percentFaster } from '../lib/evidence';
import { FlowDiagram } from './FlowDiagram';

function ProjectCard({ project }: { project: Project }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <article className="project">
      <p className="label">{project.where}</p>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <dl className="project-facts">
        {project.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="label">{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <FlowDiagram steps={project.steps} active={active} onActive={setActive} />
    </article>
  );
}

function Practices() {
  return (
    <article className="practices">
      <p className="label">Concurrency</p>
      <h3>Threading Choices That Kept Systems Fast and Stable</h3>
      <div className="practice-list">
        {practices.map((item) => (
          <div key={item.title} className="practice">
            <p className="label">{item.where}</p>
            <h4>{item.title}</h4>
            {item.figure && <p className="practice-figure">{item.figure}</p>}
            <p>{item.what}</p>
            <p className="practice-outcome">{item.outcome}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function Speedups() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <article className="speedups">
      <p className="label">Performance</p>
      <h3>Two Slow Searches, Made Faster</h3>
      <div ref={ref} className={inView ? 'speedup-list is-visible' : 'speedup-list'}>
        {speedups.map((item) => (
          <div key={item.title} className="speedup">
            <p className="label">{item.where}</p>
            <p className="speedup-figure">About {percentFaster(item.beforeSeconds, item.afterSeconds)}% Faster</p>
            <p>
              <strong>{item.title}.</strong> {item.how}
            </p>
            <div className="bar-row">
              <span>Before</span>
              <span className="bar" style={{ width: '100%' }} />
            </div>
            <div className="bar-row">
              <span>After</span>
              <span
                className="bar bar-after"
                style={{ width: `${(item.afterSeconds / item.beforeSeconds) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="footnote">{speedupNote}</p>
    </article>
  );
}

export function Work() {
  return (
    <>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
      <Practices />
      <Speedups />
    </>
  );
}
