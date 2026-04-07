export const formatDateTime = (value: string): string => {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return 'Invalid date';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(parsed);
};

export const isWithinDateRange = (value: string, startDate: string, endDate: string): boolean => {
  const current = new Date(value).getTime();

  if (Number.isNaN(current)) {
    return false;
  }

  const start = startDate ? new Date(`${startDate}T00:00`).getTime() : null;
  const end = endDate ? new Date(`${endDate}T23:59`).getTime() : null;

  if (start !== null && current < start) {
    return false;
  }

  if (end !== null && current > end) {
    return false;
  }

  return true;
};
