const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const DISPLAY_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

function pad(value) {
  return String(value).padStart(2, '0');
}

const DateUtils = {
  DATE_PATTERN: 'yyyy-MM-dd',
  DATETIME_PATTERN: "yyyy-MM-dd'T'HH:mm:ss",

  isValidDate(value) {
    if (value === null || value === undefined) {
      return false;
    }
    const text = String(value).trim();
    const match = DATE_PATTERN.exec(text);
    if (!match) {
      return false;
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  },

  isRangeValid(start, end) {
    if (!DateUtils.isValidDate(start) || !DateUtils.isValidDate(end)) {
      return false;
    }
    return DateUtils.daysBetween(start, end) >= 0;
  },

  parseDate(value) {
    if (!DateUtils.isValidDate(value)) {
      return null;
    }
    const parts = String(value).trim().split('-');
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  },

  isoFromDate(date) {
    if (!date) {
      return '';
    }
    return (
      date.getFullYear() +
      '-' +
      pad(date.getMonth() + 1) +
      '-' +
      pad(date.getDate())
    );
  },

  today() {
    return DateUtils.isoFromDate(new Date());
  },

  now() {
    const date = new Date();
    return (
      DateUtils.isoFromDate(date) +
      'T' +
      pad(date.getHours()) +
      ':' +
      pad(date.getMinutes()) +
      ':' +
      pad(date.getSeconds())
    );
  },

  formatDisplayDate(iso) {
    if (!DateUtils.isValidDate(iso)) {
      return iso === null || iso === undefined ? '' : String(iso);
    }
    const parts = String(iso).trim().split('-');
    return parts[2] + '/' + parts[1] + '/' + parts[0];
  },

  formatRange(start, end) {
    return (
      DateUtils.formatDisplayDate(start) +
      ' - ' +
      DateUtils.formatDisplayDate(end)
    );
  },

  daysBetween(start, end) {
    if (!DateUtils.isValidDate(start) || !DateUtils.isValidDate(end)) {
      return 0;
    }
    const from = DateUtils.parseDate(start);
    const to = DateUtils.parseDate(end);
    if (!from || !to) {
      return 0;
    }
    const utcFrom = Date.UTC(
      from.getFullYear(),
      from.getMonth(),
      from.getDate(),
    );
    const utcTo = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
    return Math.round((utcTo - utcFrom) / 86400000);
  },

  monthLabel(year, monthIndex) {
    const months = [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ];
    return months[monthIndex] + ' ' + year;
  },
};

export {DISPLAY_DATE};
export default DateUtils;
