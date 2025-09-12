import { MMKV } from 'react-native-mmkv';
import { getOrCreateMMKVKey } from '../utils/encryptionKeyManager';

let _storage: MMKV | null = null;
export let tokenStorageReady: Promise<void> | undefined;

export function initTokenStorage(): Promise<void> {
  if (tokenStorageReady) return tokenStorageReady;
  tokenStorageReady = (async () => {
    const encryptionKey = await getOrCreateMMKVKey();
    _storage = new MMKV({
      id: 'teaser-auth',
      encryptionKey,
    });
  })();
  return tokenStorageReady;
}

function storage(): MMKV {
  if (!_storage) throw new Error('MMKV not init.');
  return _storage!;
}

const K_ACCESS = 'auth.accessToken';
const K_REFRESH = 'auth.refreshToken';

function ensureInit(): Promise<void> {
  return tokenStorageReady ?? initTokenStorage();
}

export const setAccessToken = (token: string) => {
  if (_storage) {
    _storage.set(K_ACCESS, token);
  } else {
    ensureInit().then(() => _storage?.set(K_ACCESS, token));
  }
};
export const getAccessToken = (): string | undefined =>
  _storage?.getString(K_ACCESS) ?? undefined;
export const clearAccessToken = () => {
  if (_storage) {
    _storage.delete(K_ACCESS);
  } else {
    ensureInit().then(() => _storage?.delete(K_ACCESS));
  }
};

export const setRefreshToken = (token: string) => {
  if (_storage) {
    _storage.set(K_REFRESH, token);
  } else {
    ensureInit().then(() => _storage?.set(K_REFRESH, token));
  }
};
export const getRefreshToken = (): string | undefined =>
  _storage?.getString(K_REFRESH) ?? undefined;
export const clearRefreshToken = () => {
  if (_storage) {
    _storage.delete(K_REFRESH);
  } else {
    ensureInit().then(() => _storage?.delete(K_REFRESH));
  }
};

export const clearAllAuth = () => {
  clearAccessToken();
  clearRefreshToken();
};

export const getAuthHeader = (): { Authorization?: string } => {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};
