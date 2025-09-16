export type ApiPostBookmarkResponse<T = any> = {
  data: T;
  statusCode: number;
  message: string;
  timestamp: string;
};

export type Reactions = {
  count: number;
};

export type Bookmark = {
  id: string;
  createdAt: string;
  updatedAt: string;
  post: Post;
  user: User;
};

export type Post = {
  id: string;
  createdAt: string;
  updatedAt: string;
  content: string;
  imageUrl?: string;
  source: string;
  sourceUrl: string;
  sourceId: string;
  author: string;
  authorUrl: string;
  userId: string;
  sourceLink: string;
};
export type User = {
  id: string;
  createAt: string;
  updateAt: string;
  discordId: string | null;
  email: string;
  name: string;
  phone: string | null;
};

export type GetRequestBody = {
  postId: string;
};

// {
//     "data": {
//         "id": "0deecbf8-40b9-4859-bfa9-bca627daafd9",
//         "createdAt": "2025-09-12T07:45:34.119Z",
//         "updatedAt": "2025-09-12T07:45:34.119Z",
//         "post": {
//             "id": "0b2bc0e3-957b-44fd-9822-94f2813c8297",
//             "createdAt": "2025-09-08T08:12:55.940Z",
//             "updatedAt": "2025-09-07T22:50:20.665Z",
//             "content": "\nThe Pentagon on Sept. 5 announced a slate of senior leadership shifts, including new appointments to key command and planning posts.\nThe post Pentagon announces senior U.S. Space Force leadership changes appeared first on SpaceNews.",
//             "imageUrl": "https://i0.wp.com/spacenews.com/wp-content/uploads/2025/09/241211-F-LE393-1488-scaled.jpg?fit=1024%2C731&ssl=1",
//             "source": "SpaceNews",
//             "sourceUrl": "https://spacenews.com/pentagon-announces-senior-u-s-space-force-leadership-changes/",
//             "sourceId": "32891",
//             "author": "Sandra Erwin",
//             "authorUrl": null
//         },
//         "user": {
//             "id": "c945b31f-0e0d-4d5b-97c8-cbe3dcb8c174",
//             "createdAt": "2025-09-06T09:30:54.595Z",
//             "updatedAt": "2025-09-08T03:16:05.051Z",
//             "discordId": null,
//             "email": "user@example.com",
//             "name": "User Name Updated 2",
//             "phone": "0865294312"
//         }
//     },
//     "statusCode": 200,
//     "message": "Bookmark created successfully",
//     "timestamp": "2025-09-12T07:45:34.129Z"
// }
