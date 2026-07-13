import { createApi } from './api';

export const simpanStok = (
  apiUrl: string,
  token: string,
  payload: any
) => {
  const api = createApi(apiUrl);
  return api.post(`${apiUrl}/simpan`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateStok = (
  apiUrl: string,
  token: string,
  payload: any
) => {
  const api = createApi(apiUrl);
  return api.post(`${apiUrl}/update`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
