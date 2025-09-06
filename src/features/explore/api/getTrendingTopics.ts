export const getTrendingTopics = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));

  return [
    {
      id: 1,
      title: 'ScienceBreakthroughs',
    },
    { id: 2, title: 'SportsDigest' },
    { id: 3, title: 'TechUpdates' },
    { id: 4, title: 'HealthInsights' },
  ];
};
