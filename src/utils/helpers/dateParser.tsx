import type { ReactNode } from 'react';

export const dateParser = (date: string | Date, short = true): ReactNode => {
  void short;

  const now = new Date();
  const targetDate = new Date(date);
  const diffMilliseconds = now.getTime() - targetDate.getTime();
  const diffMinutes = Math.floor(diffMilliseconds / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const formatTimeAgo = (value: number, unit: string) =>
    `Added ${value} ${value === 1 ? unit : `${unit}s`} ago`;
  const formattedDate = targetDate
    .toLocaleString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .replace('AM', 'am')
    .replace('PM', 'pm');
  const withDate = (text: string) => (
    <>
      {text} <span className="italic">({formattedDate})</span>
    </>
  );

  if (diffHours < 1) {
    return withDate(formatTimeAgo(diffMinutes, 'minute'));
  }
  if (diffDays < 1) {
    return withDate(formatTimeAgo(diffHours, 'hour'));
  }
  if (diffDays < 7) {
    return withDate(formatTimeAgo(diffDays, 'day'));
  }
  if (diffDays < 30) {
    const diffWeeks = Math.floor(diffDays / 7);
    return withDate(formatTimeAgo(diffWeeks, 'week'));
  }

  const diffMonths =
    (now.getFullYear() - targetDate.getFullYear()) * 12 +
    now.getMonth() -
    targetDate.getMonth();
  if (diffMonths < 12) {
    return withDate(formatTimeAgo(diffMonths, 'month'));
  }

  const diffYears = Math.floor(diffMonths / 12);
  return withDate(formatTimeAgo(diffYears, 'year'));
};
