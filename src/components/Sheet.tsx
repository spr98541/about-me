import type { ReactNode } from 'react';

type Props = {
  id: string;
  number: number;
  total: number;
  title: string;
  note: string;
  children: ReactNode;
};

export function Sheet({ id, number, total, title, note, children }: Props) {
  const headingId = `${id}-title`;
  const pad = (value: number) => String(value).padStart(2, '0');

  return (
    <section id={id} className="sheet" aria-labelledby={headingId}>
      <div className="sheet-head">
        <span className="label sheet-no">
          Sheet {pad(number)} of {pad(total)}
        </span>
        <h2 id={headingId}>{title}</h2>
        <span className="label sheet-note">{note}</span>
      </div>
      <div className="sheet-body">{children}</div>
    </section>
  );
}
