import type { CSSProperties } from 'react';
import type { FlowStep } from '../content';
import { useInView } from '../hooks';

type LayoutProps = {
  steps: FlowStep[];
  active: string | null;
  onActive: (id: string | null) => void;
  vertical: boolean;
};

const PAD = 3;

function FlowLayout({ steps, active, onActive, vertical }: LayoutProps) {
  const box = vertical ? { w: 240, h: 44, gap: 26 } : { w: 124, h: 52, gap: 34 };
  const stride = (vertical ? box.h : box.w) + box.gap;
  const length = steps.length * stride - box.gap + PAD * 2;
  const breadth = (vertical ? box.w : box.h) + PAD * 2;
  const width = vertical ? breadth : length;
  const height = vertical ? length : breadth;

  return (
    <svg
      className={vertical ? 'flow flow-vertical' : 'flow flow-horizontal'}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
    >
      {steps.map((step, index) => {
        const x = PAD + (vertical ? 0 : index * stride);
        const y = PAD + (vertical ? index * stride : 0);
        const fromX = vertical ? x + box.w / 2 : x + box.w;
        const fromY = vertical ? y + box.h : y + box.h / 2;
        const toX = vertical ? fromX : fromX + box.gap;
        const toY = vertical ? fromY + box.gap : fromY;
        const isLast = index === steps.length - 1;

        return (
          <g
            key={step.id}
            className={step.id === active ? 'flow-step is-active' : 'flow-step'}
            style={{ '--i': index } as CSSProperties}
            onMouseEnter={() => onActive(step.id)}
            onMouseLeave={() => onActive(null)}
          >
            <rect x={x} y={y} width={box.w} height={box.h} rx={3} pathLength={1} />
            <text x={x + box.w / 2} y={y + box.h / 2} textAnchor="middle" dominantBaseline="central">
              {step.label}
            </text>
            {!isLast && (
              <>
                <line x1={fromX} y1={fromY} x2={toX} y2={toY} pathLength={1} />
                <circle cx={toX} cy={toY} r={3} />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

type Props = {
  steps: FlowStep[];
  active: string | null;
  onActive: (id: string | null) => void;
};

// The drawing is decorative; the numbered list below it carries the same content for everyone.
export function FlowDiagram({ steps, active, onActive }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={inView ? 'is-visible' : undefined}>
      <FlowLayout steps={steps} active={active} onActive={onActive} vertical={false} />
      <FlowLayout steps={steps} active={active} onActive={onActive} vertical />
      <ol className="flow-legend">
        {steps.map((step) => (
          <li
            key={step.id}
            className={step.id === active ? 'is-active' : undefined}
            onMouseEnter={() => onActive(step.id)}
            onMouseLeave={() => onActive(null)}
          >
            <strong>{step.label}</strong>
            {step.detail}
          </li>
        ))}
      </ol>
    </div>
  );
}
