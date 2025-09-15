export interface UserRole {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  description?: string;
}

export interface User {
  id: string;
  createdAt: string;
  updatedAt: string;
  discordId?: string;
  email: string;
  name: string;
  phone?: string;
  userRoles: UserRole[];
}
