import * as SecureStore from 'expo-secure-store';

const K_ACCESS = 'auth.accessToken';
const K_REFRESH = 'auth.refreshToken';
const UNSET = Symbol('unset');
let _cachedAccessToken: string | undefined | typeof UNSET = UNSET;
let _cachedRefreshToken: string | undefined | typeof UNSET = UNSET;

const SECURE_OPTS: SecureStore.SecureStoreOptions = {
  requireAuthentication: false,
};

export async function setAccessToken(token: string): Promise<void> {
  _cachedAccessToken = token;
  await SecureStore.setItemAsync(K_ACCESS, token, SECURE_OPTS);
}

export async function getAccessToken(): Promise<string | undefined> {
  if (_cachedAccessToken !== UNSET) return _cachedAccessToken;
  const v = await SecureStore.getItemAsync(K_ACCESS);
  if (_cachedAccessToken === UNSET) _cachedAccessToken = v ?? undefined;
  return v ?? undefined;
}

export async function clearAccessToken(): Promise<void> {
  _cachedAccessToken = undefined;
  await SecureStore.deleteItemAsync(K_ACCESS);
}

export async function setRefreshToken(token: string): Promise<void> {
  _cachedRefreshToken = token;
  await SecureStore.setItemAsync(K_REFRESH, token, SECURE_OPTS);
}

export async function getRefreshToken(): Promise<string | undefined> {
  if (_cachedRefreshToken !== UNSET) return _cachedRefreshToken;
  const v = await SecureStore.getItemAsync(K_REFRESH);
  if (_cachedRefreshToken === UNSET) _cachedRefreshToken = v ?? undefined;
  return v ?? undefined;
}

export async function clearRefreshToken(): Promise<void> {
  _cachedRefreshToken = undefined;
  await SecureStore.deleteItemAsync(K_REFRESH);
}

export async function clearAllAuth(): Promise<void> {
  await Promise.all([clearAccessToken(), clearRefreshToken()]);
}

export async function getAuthHeader(): Promise<{ Authorization?: string }> {
  const token = await getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
