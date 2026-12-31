import { describe, expect, it } from 'vitest';
import { roles, skillGroups, speedups } from '../content';
import { buildMailto, telHref } from './contact';
import { findEvidence, percentFaster } from './evidence';

describe('findEvidence', () => {
  it('returns matching statements with their company, in role order', () => {
    const found = findEvidence(['q1', 'c12'], roles);
    expect(found.map((item) => item.id)).toEqual(['c12', 'q1']);
    expect(found[1].company).toBe('Quantiphi Analytics Solutions');
  });

  it('ignores ids that do not exist', () => {
    expect(findEvidence(['missing'], roles)).toEqual([]);
  });
});

describe('content consistency', () => {
  it('uses each statement id once', () => {
    const ids = roles.flatMap((role) => role.statements.map((statement) => statement.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('links every skill only to statements that exist', () => {
    for (const group of skillGroups) {
      for (const skill of group.skills) {
        expect(findEvidence(skill.evidence, roles), skill.name).toHaveLength(skill.evidence.length);
      }
    }
  });
});

describe('percentFaster', () => {
  it('matches the figures quoted in the experience statements', () => {
    expect(speedups.map((item) => percentFaster(item.beforeSeconds, item.afterSeconds))).toEqual([70, 50]);
  });

  it('returns 0 for values that make no sense', () => {
    expect(percentFaster(0, 3)).toBe(0);
    expect(percentFaster(5, 10)).toBe(0);
  });
});

describe('contact links', () => {
  it('encodes the name and message into a mailto link', () => {
    const link = buildMailto('a@b.co', ' Asha ', 'Hello & welcome?\nLine two');
    expect(link).toBe(
      'mailto:a@b.co?subject=Portfolio%20enquiry%20from%20Asha&body=Hello%20%26%20welcome%3F%0ALine%20two%0A%0AAsha',
    );
  });

  it('works without a name', () => {
    expect(buildMailto('a@b.co', '', 'Hi')).toBe('mailto:a@b.co?subject=Portfolio%20enquiry&body=Hi');
  });

  it('strips spaces from phone numbers', () => {
    expect(telHref('+91 90000 00000')).toBe('tel:+919000000000');
  });
});
