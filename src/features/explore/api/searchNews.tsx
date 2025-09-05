export type NewsItem = {
  id: number;
  imageUrl: string;
  title: string;
  authorName: string;
  readMins: number;
};

export const searchNews = async ({
  searchText,
}: {
  searchText?: string;
}): Promise<NewsItem[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));

  const allNews: NewsItem[] = [
    {
      id: 1,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'Sport and Society: How Major Events Impact Global Culture and Economy',
      authorName: 'Kyle Feldscher',
      readMins: 6,
    },
    {
      id: 2,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title: 'Why Sport Psychology is Crucial for Elite Athletes’ Success',
      authorName: 'Polina Shemanova',
      readMins: 3,
    },
    {
      id: 3,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
      authorName: 'Michael Chen',
      readMins: 6,
    },
    {
      id: 4,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
      authorName: 'Michael Chennnnnnnnnnnnnnnnnn',
      readMins: 6,
    },
    {
      id: 5,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
      authorName: 'Michael Chen',
      readMins: 6,
    },
    {
      id: 6,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
      authorName: 'Michael Chen',
      readMins: 6,
    },
    {
      id: 7,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
      authorName: 'Michael Chen',
      readMins: 6,
    },
    {
      id: 8,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
      authorName: 'Michael Chen',
      readMins: 6,
    },
    {
      id: 9,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
      authorName: 'Michael Chen',
      readMins: 6,
    },
    {
      id: 10,
      imageUrl:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
      title:
        'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
      authorName: 'Michael Chen',
      readMins: 6,
    },
  ];

  if (!searchText) return allNews;

  return allNews.filter(news =>
    news.title.toLowerCase().includes(searchText.toLowerCase()),
  );
};
