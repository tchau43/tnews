import * as SecureStore from 'expo-secure-store';

const K_ACCESS = 'auth.accessToken';
const K_REFRESH = 'auth.refreshToken';

let _cachedAccessToken: string | null = null;
let _cachedRefreshToken: string | null = null;

const SECURE_OPTS: SecureStore.SecureStoreOptions = {
  requireAuthentication: false,
};

export async function setAccessToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(K_ACCESS, token, SECURE_OPTS);
  _cachedAccessToken = token;
}

export async function getAccessToken(): Promise<string | undefined> {
  if (_cachedAccessToken !== null) return _cachedAccessToken || undefined;
  const v = await SecureStore.getItemAsync(K_ACCESS);
  _cachedAccessToken = v ?? null;
  return v ?? undefined;
}

export async function clearAccessToken(): Promise<void> {
  await SecureStore.deleteItemAsync(K_ACCESS);
  _cachedAccessToken = null;
}

export async function setRefreshToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(K_REFRESH, token, SECURE_OPTS);
  _cachedRefreshToken = token;
}

export async function getRefreshToken(): Promise<string | undefined> {
  if (_cachedRefreshToken !== null) return _cachedRefreshToken || undefined;
  const v = await SecureStore.getItemAsync(K_REFRESH);
  _cachedRefreshToken = v ?? null;
  return v ?? undefined;
}

export async function clearRefreshToken(): Promise<void> {
  await SecureStore.deleteItemAsync(K_REFRESH);
  _cachedRefreshToken = null;
}

export async function clearAllAuth(): Promise<void> {
  await Promise.all([clearAccessToken(), clearRefreshToken()]);
}

export async function getAuthHeader(): Promise<{ Authorization?: string }> {
  const token = await getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
