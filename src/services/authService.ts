import { createApi } from './api';

export const loginRequest = (apiUrl: string, email: string, password: string) => {
  const api = createApi(apiUrl);
  return api.post(`${apiUrl}/login`, {
    user_name: email,
    password,
    akses: 'access-non-pajak',
  });
};

export const logoutRequest = (apiUrl: string, token: string) => {
  const api = createApi(apiUrl);
  return api.post(
    `${apiUrl}/logout`,
    { akses: 'access-non-pajak' },
    { headers: { Authorization: `Bearer ${token}` } }
  );
};
