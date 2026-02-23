export interface DurationPart {
  unit: string;
  value: number;
  label: string; // always plural
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;
const MS_PER_WEEK = 7 * MS_PER_DAY;
const MS_PER_MONTH = 30.436875 * MS_PER_DAY;   // Gregorian average
const MS_PER_YEAR = 365.2425 * MS_PER_DAY;     // Gregorian average

export function calculateDuration(
  birth: Date,
  now: Date = new Date(),
  selectedUnits: string[] = ['years', 'months', 'days']
): DurationPart[] {
  const diffMs = now.getTime() - birth.getTime();

  if (diffMs < 0) {
    return [{ unit: 'error', value: 0, label: 'Birth date is in the future' }];
  }

  // Total-based units (floor division of milliseconds)
  const totalYears = Math.floor(diffMs / MS_PER_YEAR);
  const totalMonths = Math.floor(diffMs / MS_PER_MONTH);
  const totalWeeks = Math.floor(diffMs / MS_PER_WEEK);
  const totalDays = Math.floor(diffMs / MS_PER_DAY);
  const totalHours = Math.floor(diffMs / MS_PER_HOUR);
  const totalMinutes = Math.floor(diffMs / MS_PER_MINUTE);
  const totalSeconds = Math.floor(diffMs / MS_PER_SECOND);

  // Calendar-aware breakdown (completed years/months/days + remainder time)
  let cyears = now.getFullYear() - birth.getFullYear();
  let cmonths = now.getMonth() - birth.getMonth();
  let cdays = now.getDate() - birth.getDate();
  let chours = now.getHours() - birth.getHours();
  let cminutes = now.getMinutes() - birth.getMinutes();
  let cseconds = now.getSeconds() - birth.getSeconds();
  let cms = now.getMilliseconds() - birth.getMilliseconds();

  // Borrow logic
  if (cms < 0) { cseconds--; cms += 1000; }
  if (cseconds < 0) { cminutes--; cseconds += 60; }
  if (cminutes < 0) { chours--; cminutes += 60; }
  if (chours < 0) { cdays--; chours += 24; }
  if (cdays < 0) {
    cmonths--;
    const prevMonthLast = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    cdays += prevMonthLast;
  }
  if (cmonths < 0) {
    cyears--;
    cmonths += 12;
  }

  const parts: DurationPart[] = [];
  const hasCalendarHigher = selectedUnits.includes('years') || selectedUnits.includes('months');
  const hasHigherUnit = selectedUnits.some(u => ['years', 'months', 'days', 'weeks'].includes(u));

  if (selectedUnits.includes('years')) {
    parts.push({ unit: 'years', value: cyears, label: 'years' });
  }
  if (selectedUnits.includes('months')) {
    const mValue = selectedUnits.includes('years') ? cmonths : totalMonths;
    parts.push({ unit: 'months', value: mValue, label: 'months' });
  }
  if (selectedUnits.includes('days')) {
    const dValue = hasCalendarHigher ? cdays : totalDays;
    parts.push({ unit: 'days', value: dValue, label: 'days' });
  }
  if (selectedUnits.includes('weeks')) {
    parts.push({ unit: 'weeks', value: totalWeeks, label: 'weeks' });
  }

  const hValue = hasHigherUnit ? chours : totalHours;
  const minValue = hasHigherUnit ? cminutes : totalMinutes;
  const sValue = hasHigherUnit ? cseconds : totalSeconds;

  if (selectedUnits.includes('hours')) {
    parts.push({ unit: 'hours', value: hValue, label: 'hours' });
  }
  if (selectedUnits.includes('minutes')) {
    parts.push({ unit: 'minutes', value: minValue, label: 'minutes' });
  }
  if (selectedUnits.includes('seconds')) {
    parts.push({ unit: 'seconds', value: sValue, label: 'seconds' });
  }

  return parts;
}