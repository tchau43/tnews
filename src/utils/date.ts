type GreetingKey = 'goodMorning' | 'goodAfternoon' | 'goodEvening';

export const getGreetingByTime = (): GreetingKey => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return 'goodMorning';
  if (hour >= 12 && hour < 18) return 'goodAfternoon';
  return 'goodEvening';
};

export const convertToISO = (input: string) => {
  const months: Record<string, string> = {
    January: '01',
    February: '02',
    March: '03',
    April: '04',
    May: '05',
    June: '06',
    July: '07',
    August: '08',
    September: '09',
    October: '10',
    November: '11',
    December: '12',
  };

  const [monthName, day, year] = input.replace(',', '').split(' ');
  const month = months[monthName];
  const dayPadded = day.padStart(2, '0');
  return `${year}-${month}-${dayPadded}`;
};
