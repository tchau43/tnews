import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/en';
import 'dayjs/locale/vi';
import i18n from '@/i18n/config';

dayjs.extend(relativeTime);
dayjs.locale(i18n.language);

i18n.on('languageChanged', lng => {
  dayjs.locale(lng);
});

export default dayjs;
