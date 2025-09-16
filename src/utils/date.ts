import dayjs from 'dayjs';
import { t } from 'i18next';

export const timeAgo = (timestamp: string | number | Date): string => {
  const now = dayjs();
  const time = dayjs(timestamp);
  if (!time.isValid()) return '';

  const diff = now.diff(time, 'second');
  if (diff < 60) return t('timeSince:second', { count: diff });
  if (diff < 3600)
    return t('timeSince:minute', { count: Math.floor(diff / 60) });
  if (diff < 86400)
    return t('timeSince:hour', { count: Math.floor(diff / 3600) });
  if (diff < 30 * 86400)
    return t('timeSince:day', { count: Math.floor(diff / 86400) });

  return time.format('MMM D, YYYY');
};
