export type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  createdAt: string;
};

export type NotificationSection = {
  title: string;
  data: NotificationItem[];
};

const now = new Date();
const iso = (d: Date) => d.toISOString();

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    title: 'Notifications',
    description:
      'Lorem Ipsum has been the industry"s standard dummy text ever since the...',
    time: '8.34 AM',
    createdAt: iso(now),
  },
  {
    id: '2',
    title: 'Notifications',
    description:
      'Lorem Ipsum has been the industry"s standard dummy text ever since the...',
    time: '10.12 AM',
    createdAt: iso(now),
  },
  {
    id: '3',
    title: 'Notifications',
    description:
      'Lorem Ipsum has been the industry"s standard dummy text ever since the...',
    time: '4.02 PM',
    createdAt: iso(now),
  },
  {
    id: '4',
    title: 'Notifications',
    description: 'Yesterday example…',
    time: '9.01 AM',
    createdAt: iso(
      new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1),
    ),
  },
  {
    id: '5',
    title: 'Notifications',
    description: 'Another yesterday…',
    time: '11.20 AM',
    createdAt: iso(
      new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1),
    ),
  },
  {
    id: '6',
    title: 'Notifications',
    description: 'Earlier this week…',
    time: '2.15 PM',
    createdAt: iso(
      new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3),
    ),
  },
];

function getSectionTitle(d: Date, today = new Date()): string {
  const td = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const dd = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.round(
    (td.getTime() - dd.getTime()) / (24 * 60 * 60 * 1000),
  );

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return 'This Week';
  return 'Older';
}

export type ListParams = {
  page?: number;
  pageSize?: number;
  q?: string;
};

export async function listNotifications(params: ListParams = {}): Promise<{
  items: NotificationItem[];
  page: number;
  pageSize: number;
  total: number;
}> {
  const { page = 1, pageSize = 20, q } = params;

  let filtered = MOCK_NOTIFICATIONS;
  if (q && q.trim()) {
    const key = q.trim().toLowerCase();
    filtered = filtered.filter(
      n =>
        n.title.toLowerCase().includes(key) ||
        n.description.toLowerCase().includes(key),
    );
  }

  filtered = [...filtered].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paged = filtered.slice(start, end);

  await new Promise(res => setTimeout(res, 500));

  return {
    items: paged,
    page,
    pageSize,
    total: filtered.length,
  };
}

export async function listNotificationSections(
  params: ListParams = {},
): Promise<NotificationSection[]> {
  const { items } = await listNotifications(params);

  const map = new Map<string, NotificationItem[]>();
  items.forEach(it => {
    const section = getSectionTitle(new Date(it.createdAt));
    if (!map.has(section)) map.set(section, []);
    map.get(section)!.push(it);
  });

  const order = ['Today', 'Yesterday', 'This Week', 'Older'];
  const sections: NotificationSection[] = order
    .filter(title => map.has(title))
    .map(title => ({ title, data: map.get(title)! }));

  return sections;
}
