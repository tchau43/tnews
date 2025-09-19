type GreetingKey = 'goodMorning' | 'goodAfternoon' | 'goodEvening';

export const getGreetingByTime = (): GreetingKey => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return 'goodMorning';
  if (hour >= 12 && hour < 18) return 'goodAfternoon';
  return 'goodEvening';
};
