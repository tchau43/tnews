import { MMKV } from 'react-native-mmkv';
import { getOrCreateMMKVKey } from './mmkvKey';

let _storage: MMKV | null = null;
export let tokenStorageReady: Promise<void> | null = null;

export function initTokenStorage() {
  if (tokenStorageReady) return tokenStorageReady;
  tokenStorageReady = (async () => {
    const encryptionKey = await getOrCreateMMKVKey();
    _storage = new MMKV({
      id: 'teaser-auth',
      encryptionKey, 
    });
  })();
  console.log('[initTokenStorage] done');
  return tokenStorageReady;
}

function storage(): MMKV {
  if (!_storage) throw new Error('MMKV not init.');
  return _storage!;
}

const K_ACCESS = 'auth.accessToken';
const K_REFRESH = 'auth.refreshToken';

export const setAccessToken = (token: string) => storage().set(K_ACCESS, token);
export const getAccessToken = (): string | undefined =>
  storage().getString(K_ACCESS) ?? undefined;
export const clearAccessToken = () => storage().delete(K_ACCESS);

export const setRefreshToken = (token: string) => storage().set(K_REFRESH, token);
export const getRefreshToken = (): string | undefined =>
  storage().getString(K_REFRESH) ?? undefined;
export const clearRefreshToken = () => storage().delete(K_REFRESH);

export const clearAllAuth = () => {
  clearAccessToken();
  clearRefreshToken();
};

export const getAuthHeader = (): { Authorization?: string } => {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};
