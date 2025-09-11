import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({
  id: 'teaser-auth',
  encryptionKey: process.env.EXPO_PUBLIC_MKV_ENCRYPTION_KEY,
});

const K_ACCESS = 'auth.accessToken';
const K_REFRESH = 'auth.refreshToken';
const K_USER = 'auth.user';

export const setAccessToken = (token: string) => {
  storage.set(K_ACCESS, token);
};
export const getAccessToken = (): string | undefined => {
  const v = storage.getString(K_ACCESS);
  return v ?? undefined;
};
export const clearAccessToken = () => storage.delete(K_ACCESS);

export const setRefreshToken = (token: string) => {
  storage.set(K_REFRESH, token);
};
export const getRefreshToken = (): string | undefined => {
  const v = storage.getString(K_REFRESH);
  return v ?? undefined;
};
export const clearRefreshToken = () => storage.delete(K_REFRESH);

export const setAuthUser = (user: any) =>
  storage.set(K_USER, JSON.stringify(user));
export const getAuthUser = <T = any>(): T | undefined => {
  const v = storage.getString(K_USER);
  if (!v) return undefined;
  try {
    return JSON.parse(v) as T;
  } catch {
    return undefined;
  }
};
export const clearAuthUser = () => storage.delete(K_USER);

export const clearAllAuth = () => {
  clearAccessToken();
  clearRefreshToken();
  clearAuthUser();
};

export const getAuthHeader = (): { Authorization?: string } => {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};
