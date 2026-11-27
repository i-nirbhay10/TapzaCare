export type TimeOfDayPeriod = 'morning' | 'afternoon' | 'evening';

export function getTimeOfDayPeriod(date: Date = new Date()): TimeOfDayPeriod {
  const hour = date.getHours();
  if (hour < 12) {
    return 'morning';
  }
  if (hour < 17) {
    return 'afternoon';
  }
  return 'evening';
}

export interface UpcomingDateOption {
  dateString: string; // YYYY-MM-DD
  dayShort: string; // Mon, Tue, etc.
  dayNumber: string; // 28
  monthShort: string; // Nov
  isToday: boolean;
  isDisabled: boolean;
}

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayIsoDate(): string {
  return formatIsoDate(new Date());
}

export function generateUpcomingDates(
  availableDates: string[],
  daysCount = 7,
  baseDate: Date = new Date(2026, 10, 28),
): UpcomingDateOption[] {
  const availableSet = new Set(availableDates);
  const result: UpcomingDateOption[] = [];

  for (let i = 0; i < daysCount; i += 1) {
    const current = new Date(baseDate);
    current.setDate(baseDate.getDate() + i);
    const dateString = formatIsoDate(current);
    result.push({
      dateString,
      dayShort: i === 0 ? 'Today' : DAY_NAMES[current.getDay()],
      dayNumber: String(current.getDate()).padStart(2, '0'),
      monthShort: MONTH_NAMES[current.getMonth()],
      isToday: i === 0,
      isDisabled: availableSet.size > 0 ? !availableSet.has(dateString) : false,
    });
  }

  return result;
}

export function formatReadableDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) {
    return isoDate;
  }
  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const dateObj = new Date(year, monthIndex, day);
  if (Number.isNaN(dateObj.getTime())) {
    return isoDate;
  }
  const dayName = DAY_NAMES[dateObj.getDay()];
  const monthName = MONTH_NAMES[monthIndex] ?? '';
  return `${dayName}, ${day} ${monthName} ${year}`;
}
