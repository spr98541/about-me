import { roles, skillGroups, type Skill } from '../content';
import { findEvidence } from '../lib/evidence';

type Props = {
  selected: Skill | null;
  onSelect: (skill: Skill | null) => void;
};

export function Skills({ selected, onSelect }: Props) {
  const evidence = selected ? findEvidence(selected.evidence, roles) : [];

  return (
    <>
      <p>Select a skill with a coloured dot to see where I used it.</p>
      {skillGroups.map((group) => (
        <div key={group.title} className="skill-group" data-tone={group.tone}>
          <h3>{group.title}</h3>
          <p className="skill-note">{group.note}</p>
          <ul className="skill-list">
            {group.skills.map((skill) => (
              <li key={skill.name}>
                {skill.evidence.length > 0 ? (
                  <button
                    type="button"
                    className="skill"
                    aria-pressed={selected?.name === skill.name}
                    onClick={() => onSelect(selected?.name === skill.name ? null : skill)}
                  >
                    {skill.name}
                  </button>
                ) : (
                  <span className="skill">{skill.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="evidence" aria-live="polite">
        {selected ? (
          <>
            <p className="label">Where I used {selected.name}</p>
            <ul>
              {evidence.map((item) => (
                <li key={item.id}>
                  <a href={`#statement-${item.id}`}>{item.company}</a>: {item.text}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="label">No Skill Selected</p>
        )}
      </div>
    </>
  );
}
