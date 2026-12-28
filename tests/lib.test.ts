import { describe, expect, it } from 'vitest';
import campaignData from '../src/data/campaign.json';
import { expenses } from '../src/data/content.ts';
import { parseCampaign, progress } from '../src/lib/campaign.ts';
import { euros, longDate, parseEuros } from '../src/lib/format.ts';
import { costAfterDeduction } from '../src/lib/tax.ts';

const valid = { goal: 2605, raised: 0, donors: 0, updatedAt: null, news: null };

describe('datos publicados', () => {
  it('la campaña es válida', () => {
    expect(() => parseCampaign(campaignData)).not.toThrow();
  });

  it('los gastos suman el objetivo', () => {
    expect(expenses.reduce((sum, { amount }) => sum + amount, 0)).toBe(campaignData.goal);
  });
});

describe('parseCampaign', () => {
  it.each([
    [{ ...valid, raised: -1 }, /recaudado/],
    [{ ...valid, raised: '100' }, /recaudado/],
    [{ ...valid, goal: 0 }, /objetivo/],
    [{ ...valid, donors: 1.5 }, /donantes/],
    [{ ...valid, updatedAt: '2026-02-30' }, /fecha/],
    [{ ...valid, news: 'a'.repeat(281) }, /novedad/],
    [null, /objeto/],
  ])('rechaza %j', (data, message) => {
    expect(() => parseCampaign(data)).toThrow(message);
  });
});

describe('progress', () => {
  it('no pasa del 100 %', () => {
    expect(progress({ raised: 3000, goal: 2605 })).toBe(1);
    expect(progress({ raised: 1302.5, goal: 2605 })).toBe(0.5);
  });
});

describe('formato', () => {
  it('escribe euros y fechas en español', () => {
    expect(euros(2605)).toBe('2.605\u00a0€');
    expect(euros(1234.5)).toBe('1.234,50\u00a0€');
    expect(longDate('2026-12-28')).toBe('28 de diciembre');
  });

  it.each([
    ['350', 350],
    ['350,5 €', 350.5],
    ['1.234,50', 1234.5],
    ['1.234', 1234],
    ['350.50', 350.5],
    ['abc', null],
    ['', null],
    ['-5', null],
  ])('lee «%s»', (text, expected) => {
    expect(parseEuros(text)).toBe(expected);
  });
});

describe('costAfterDeduction', () => {
  it('aplica el 80 % hasta 250 € y el 40 % al resto', () => {
    expect(costAfterDeduction(50)).toBe(10);
    expect(costAfterDeduction(250)).toBe(50);
    expect(costAfterDeduction(500)).toBe(200);
  });
});
