import { useState } from 'react';
import { searchProduk } from '../services/produkService';
import { Barang } from '../types/produk';

export const useSearchProduk = (apiUrl: string, token: string | null) => {
  const [barang, setBarang] = useState<Barang[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const search = async (keyword: string, nextPage = 1) => {
    if (!token) return;
    setLoading(true);
    const res = await searchProduk(apiUrl, token, keyword, nextPage);
    setBarang(prev => nextPage === 1 ? res.data.data : [...prev, ...res.data.data]);
    setPage(res.data.meta.current_page);
    setLastPage(res.data.meta.last_page);
    setLoading(false);
  };

  return { barang, page, lastPage, loading, search };
};
