import DateUtils from '../../src/util/DateUtils';

describe('DateUtils', () => {
  test('valida datas no formato yyyy-MM-dd', () => {
    expect(DateUtils.isValidDate('2026-07-01')).toBe(true);
    expect(DateUtils.isValidDate('2026-02-30')).toBe(false);
    expect(DateUtils.isValidDate('01/07/2026')).toBe(false);
    expect(DateUtils.isValidDate(null)).toBe(false);
  });

  test('valida o intervalo de datas', () => {
    expect(DateUtils.isRangeValid('2026-07-01', '2026-07-03')).toBe(true);
    expect(DateUtils.isRangeValid('2026-07-03', '2026-07-01')).toBe(false);
  });

  test('formata para o formato de apresentação', () => {
    expect(DateUtils.formatDisplayDate('2026-07-01')).toBe('01/07/2026');
    expect(DateUtils.formatRange('2026-07-01', '2026-07-03')).toBe(
      '01/07/2026 - 03/07/2026',
    );
  });

  test('conta os dias entre duas datas', () => {
    expect(DateUtils.daysBetween('2026-07-01', '2026-07-03')).toBe(2);
    expect(DateUtils.daysBetween('2026-07-03', '2026-07-01')).toBe(-2);
  });

  test('converte uma data para o formato da API', () => {
    expect(DateUtils.isoFromDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});
