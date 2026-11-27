import { SlotPeriod, TimeSlot } from '../../types/booking.types';

interface SlotTemplate {
  suffix: string;
  time: string;
  period: SlotPeriod;
  defaultAvailable: boolean;
}

const SLOT_TEMPLATES: SlotTemplate[] = [
  { suffix: '101', time: '09:00 AM', period: 'morning', defaultAvailable: true },
  { suffix: '102', time: '09:30 AM', period: 'morning', defaultAvailable: true },
  { suffix: '103', time: '10:00 AM', period: 'morning', defaultAvailable: true },
  {
    suffix: '104',
    time: '10:30 AM',
    period: 'morning',
    defaultAvailable: false,
  },
  { suffix: '105', time: '11:15 AM', period: 'morning', defaultAvailable: true },
  {
    suffix: '201',
    time: '12:30 PM',
    period: 'afternoon',
    defaultAvailable: true,
  },
  {
    suffix: '202',
    time: '01:30 PM',
    period: 'afternoon',
    defaultAvailable: false,
  },
  {
    suffix: '203',
    time: '02:15 PM',
    period: 'afternoon',
    defaultAvailable: true,
  },
  {
    suffix: '204',
    time: '03:00 PM',
    period: 'afternoon',
    defaultAvailable: true,
  },
  { suffix: '301', time: '04:00 PM', period: 'evening', defaultAvailable: true },
  { suffix: '302', time: '05:30 PM', period: 'evening', defaultAvailable: true },
  {
    suffix: '303',
    time: '06:15 PM',
    period: 'evening',
    defaultAvailable: false,
  },
  { suffix: '304', time: '07:00 PM', period: 'evening', defaultAvailable: true },
];

export function buildSlotId(
  doctorId: string,
  date: string,
  suffix: string,
): string {
  return `slot_${doctorId}_${date}_${suffix}`;
}

export function generateDoctorSlotsForDate(
  doctorId: string,
  date: string,
  bookedSlotIds: ReadonlySet<string>,
): TimeSlot[] {
  // Date 2026-12-02 is intentionally an off-day with zero slots to demonstrate EmptyState
  if (date === '2026-12-02') {
    return [];
  }

  return SLOT_TEMPLATES.map(template => {
    const id = buildSlotId(doctorId, date, template.suffix);
    // Support both canonical slot_101 style and doctor/date scoped IDs
    const isBooked =
      bookedSlotIds.has(id) ||
      bookedSlotIds.has(`${doctorId}__slot_${template.suffix}`) ||
      bookedSlotIds.has(`slot_${template.suffix}`);

    return {
      id,
      doctorId,
      date,
      time: template.time,
      period: template.period,
      isAvailable: template.defaultAvailable && !isBooked,
    };
  });
}

export function resolveSlotDetails(
  doctorId: string,
  slotId: string,
  dateFallback = '2026-11-28',
): { date: string; time: string; period: SlotPeriod } {
  const matchedTemplate = SLOT_TEMPLATES.find(t =>
    slotId.endsWith(`_${t.suffix}`),
  );
  const dateMatch = slotId.match(/(\d{4}-\d{2}-\d{2})/);

  return {
    date: dateMatch ? dateMatch[1] : dateFallback,
    time: matchedTemplate ? matchedTemplate.time : '10:00 AM',
    period: matchedTemplate ? matchedTemplate.period : 'morning',
  };
}
