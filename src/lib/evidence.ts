import type { Role } from '../content';

export type Evidence = { id: string; company: string; text: string };

export function findEvidence(ids: string[], roles: Role[]): Evidence[] {
  const wanted = new Set(ids);
  return roles.flatMap((role) =>
    role.statements
      .filter((statement) => wanted.has(statement.id))
      .map((statement) => ({ id: statement.id, company: role.company, text: statement.text })),
  );
}

export function percentFaster(beforeSeconds: number, afterSeconds: number): number {
  if (beforeSeconds <= 0 || afterSeconds < 0 || afterSeconds > beforeSeconds) return 0;
  return Math.round(((beforeSeconds - afterSeconds) / beforeSeconds) * 100);
}
