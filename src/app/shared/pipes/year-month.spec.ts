import { formatDuration, formatYearMonth, monthsBetween } from './year-month';

describe('year-month utils', () => {
  it('formats a month and the current position', () => {
    expect(formatYearMonth('2022-12')).toBe('Dic 2022');
    expect(formatYearMonth(null)).toBe('Actualidad');
  });

  it('counts months including both ends, like LinkedIn', () => {
    expect(monthsBetween('2022-12', '2026-04')).toBe(41);
    expect(monthsBetween('2022-06', '2022-09')).toBe(4);
    expect(monthsBetween('2013-08', '2017-04')).toBe(45);
  });

  it('formats durations in Spanish', () => {
    expect(formatDuration(41)).toBe('3 años 5 meses');
    expect(formatDuration(12)).toBe('1 año');
    expect(formatDuration(1)).toBe('1 mes');
    expect(formatDuration(18)).toBe('1 año 6 meses');
  });

  it('formats dates and durations in English', () => {
    expect(formatYearMonth('2022-12', 'en')).toBe('Dec 2022');
    expect(formatYearMonth(null, 'en')).toBe('Present');
    expect(formatDuration(41, 'en')).toBe('3 years 5 months');
    expect(formatDuration(1, 'en')).toBe('1 month');
  });
});
