export interface TrendingNewsItem {
    id: string;
    rank: number;
    author: string;
    authorAvatar: string;
    title: string;
    timeText: string;
    category: string;
}

export const trendingNews: TrendingNewsItem[] = [
    {
        id: 't1',
        rank: 1,
        author: 'Avery Schmitz',
        authorAvatar: 'https://i.pravatar.cc/100?img=1',
        title: 'The US now considers these cartels and gangs terrorist group...',
        timeText: '12 hours ago',
        category: 'World',
    },
    {
        id: 't2',
        rank: 2,
        author: 'María Ortega',
        authorAvatar: 'https://i.pravatar.cc/100?img=2',
        title: 'Chipmakers rally as new 2nm node hits pilot production',
        timeText: '10 hours ago',
        category: 'Business',
    },
    {
        id: 't3',
        rank: 3,
        author: 'Kenji Watanabe',
        authorAvatar: 'https://i.pravatar.cc/100?img=3',
        title: 'Premier League title race takes dramatic twist',
        timeText: '8 hours ago',
        category: 'Sports',
    },
    {
        id: 't4',
        rank: 4,
        author: 'Amelia Brown',
        authorAvatar: 'https://i.pravatar.cc/100?img=4',
        title: 'Startups bet big on privacy‑preserving AI',
        timeText: '6 hours ago',
        category: 'Technology',
    },
    {
        id: 't5',
        rank: 5,
        author: 'David Zhang',
        authorAvatar: 'https://i.pravatar.cc/100?img=5',
        title: 'Box office surprise: indie drama tops weekend charts',
        timeText: '5 hours ago',
        category: 'Entertainment',
    },
    {
        id: 't6',
        rank: 6,
        author: 'Nora Hassan',
        authorAvatar: 'https://i.pravatar.cc/100?img=6',
        title: 'Global leaders meet to discuss climate adaptation funding',
        timeText: '3 hours ago',
        category: 'World',
    },
];