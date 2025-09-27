import { isPast, differenceInHours, formatDistanceToNow } from 'date-fns';

import { enUS } from 'date-fns/locale';

export const FormatRelativeTime = (datestring) => {
  const date = new Date(datestring);
  const now = new Date();
  const hourDifference = differenceInHours(now, date);

  if (hourDifference < 24 && isPast(date)) {
    return formatDistanceToNow(date, { addSuffix: true, locale: enUS });
  } else {
    return date.toLocaleDateString('en');
  }
};
