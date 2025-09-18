import * as SecureStore from 'expo-secure-store';

const K_ACCESS = 'auth.accessToken';
const K_REFRESH = 'auth.refreshToken';
const UNSET = Symbol('unset');
let _cachedAccessToken: string | undefined | typeof UNSET = UNSET;
_cachedAccessToken =
  'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZkNzg0YTk2LWExMTItNDJjMy05YWRjLTVkNmExMDAwNWI0NyIsImVtYWlsIjoibmd1eWVucGh1b25nYW5oMmszaHlAZ21haWwuY29tIiwidHlwIjoiYWNjZXNzIiwiaWF0IjoxNzU4MTc5OTg5LCJhdWQiOiJhY2Nlc3MiLCJzdWIiOiI2ZDc4NGE5Ni1hMTEyLTQyYzMtOWFkYy01ZDZhMTAwMDViNDcifQ.XIsx5NXZbolpQ2NQV8YuJKAsTyRdlZvFkOGUSrfUMbfzEQ0C_G9TNTQvIiZ905KzDcSnutsw9N7KfAgqHuP1dBQECEDXypkMM5Fr9VOMEgKke0u8jzAfgWkoL3dTJ8hqVS6ZVI2lgmHv4Vum_wmF6F5yIGxcg8-cRDyN9-runPxp9x0FiPP1LSMMCvnxCM-_-hUSwozkuaPPrpVJ4R0y63XuwQq-uv4OmdtU5fbJrdbHgaeikhla5aFD8HkWjDLCO_G4rbp-JitrJiTc-lOi0Goy9PxKYqh0P-cWY5TbZK1gKfKgEdzh5D60UtrsbOuk_8SFfXBlBw8mPi30Da97pA';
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
