export type User = {
  id: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  discordId: string | null;
  email: string;
  name: string;
  phone: string;
};

export type GetParamsPatchUser = {
  name: string;
  phone: string;
  avatar: string;
  email: string;
  dateOfBirth: string; // ISO format: YYYY-MM-DD
  gender: 'male' | 'female' | 'other';
};
