import * as SecureStore from 'expo-secure-store';

const K_ACCESS = 'auth.accessToken';
const K_REFRESH = 'auth.refreshToken';
const UNSET = Symbol('unset');
let _cachedAccessToken: string | undefined | typeof UNSET = UNSET;
_cachedAccessToken =
  'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImU2MmE0YTVmLWY5MDUtNDAzNS05ZWM2LTI4ZGVmZGJiMWFkNyIsImVtYWlsIjoidXNlcjFAZXhhbXBsZS5jb20iLCJ0eXAiOiJhY2Nlc3MiLCJpYXQiOjE3NTgxNjM5NjMsImF1ZCI6ImFjY2VzcyIsInN1YiI6ImU2MmE0YTVmLWY5MDUtNDAzNS05ZWM2LTI4ZGVmZGJiMWFkNyJ9.hZxwG7u4IageMwdt5cOObHEhHkDWh6CtjfRPOErrQ1BfbquaUS6oqWNxDYub8igyHe0Rm_KPsHhgeoD1LbBVVyo0zASBLjyv9xjJuUz05YwkWVkJ2AZ7htySOZSzWQ5wVisdOCldcnbdy4jqSSaHo5iktarVt3lyaEc0RmBv5yhLUlrgoh0gD2iCfZ88vOTpK0ZBtyAJgIBQbuwW07TwYjd8v7njlQt0TbZ8p-6Pp9L-HI6Zxn30-SJBiCbvZfqNtWkmwdXSRQYUYt8NU2Suq3tsX5jTn4xeEa66WWIcMfv7M9Xgw3k8UPt8nX2h6zqkE541FGuqkGsmJnDxxHuZHQ';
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
