import { createApi } from './api';

export const searchProduk = (
  apiUrl: string,
  token: string,
  keyword: string,
  kode_dist: string | null,
  page: number
) => {
  const api = createApi(apiUrl, token);

  return api.post(
    `/display/produk?page=${page}`,
    { search: keyword, kode_dist: kode_dist }
  );
};

export const getProdukDetail = (
  apiUrl: string,
  token: string,
  kode_barang: string
) => {
  const api = createApi(apiUrl, token);

  return api.post(
    `/display/produk/req`,
    { kode_barang }
  );
};
