export type SuggestedCreator = {
  id: number;
  avatar: string;
  name: string;
  username: string;
};

export const getSuggestCreators = async (): Promise<SuggestedCreator[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));

  return [
    {
      id: 1,
      avatar:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/Avatars%20People%20(1).png?alt=media&token=52344f10-cc1d-4918-a657-7c744c397ab5',
      name: 'Jane Smith',
      username: 'janesmith',
    },
    {
      id: 2,
      avatar:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/Avatars%20People.png?alt=media&token=2e23bc58-aba4-4334-b726-5c50f9212dfb',
      name: 'John Doe',
      username: 'johndoe',
    },
    {
      id: 3,
      avatar:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/Avatars.png?alt=media&token=a0d0caa4-1946-41b4-be4c-ef2ba8480ee0',
      name: 'Alice Johnson',
      username: 'alicej',
    },
    {
      id: 4,
      avatar:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/Avatars.png?alt=media&token=a0d0caa4-1946-41b4-be4c-ef2ba8480ee0',
      name: 'Alice Johnson',
      username: 'alicej',
    },
    {
      id: 5,
      avatar:
        'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/Avatars.png?alt=media&token=a0d0caa4-1946-41b4-be4c-ef2ba8480ee0',
      name: 'Alice Johnson',
      username: 'alicej',
    },
  ];
};
