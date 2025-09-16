import * as SecureStore from 'expo-secure-store';

const K_ACCESS = 'auth.accessToken';
const K_REFRESH = 'auth.refreshToken';
const UNSET = Symbol('unset');
let _cachedAccessToken: string | undefined | typeof UNSET = UNSET;
_cachedAccessToken = "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImUxMjEyNDcyLTNkNjgtNGJiOS04OTZlLTYzY2IwNzQ3Mjk5NiIsImVtYWlsIjoidXNlcjRAZXhhbXBsZS5jb20iLCJ0eXAiOiJhY2Nlc3MiLCJpYXQiOjE3NTgwMDY5NjQsImF1ZCI6ImFjY2VzcyIsInN1YiI6ImUxMjEyNDcyLTNkNjgtNGJiOS04OTZlLTYzY2IwNzQ3Mjk5NiJ9.okY2c7gQ0n4WLF0kSHk3rygIvhNzv0QQrwMGkgX10C2u4YgH5eOhyUctvzO1jpemIL4uCaXqcPvyzZ5UuVMpTPp8YpzWdz6G5sga6NhVtyS4K8tpLeAUI9BerOycAmUigcZ4u-pBckxp62YZdiY1B-OCcEy7cjrwhSuJG81JQ_qW9UOW6LvYi4DcwiAZRlsREVG-FysDryMCnCxXW4jk8w4cDMHGws3GHcSmEPIl71lpHb3ZWCWQGzg6niD_tJaERFSlZgEeHXhMRQxdMPULGGPb3RXFox57sLynTtzMnfZa3DcBs3GanxZQpLAeic7gSgO-yjb6DAVyr41be2LDhw"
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
