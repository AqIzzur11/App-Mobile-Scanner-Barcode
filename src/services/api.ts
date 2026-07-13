import axios from 'axios';

export const createApi = (baseURL: string, token?: string | null) => {
  return axios.create({
    baseURL,
    headers: token
      ? { Authorization: `Bearer ${token}` }
      : undefined,
    timeout: 8000,
  });
};
