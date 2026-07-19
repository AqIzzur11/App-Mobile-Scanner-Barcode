import { useState } from 'react';
import { Alert } from 'react-native';
import { searchProduk as searchProdukService } from '../services/produkService';

export function useProductSearch(
  apiUrl: string,
  token: string | null,
  handleLogout: () => void
) {
  const [barang, setBarang] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [activeSearch, setActiveSearch] = useState('');
  
  // 1. TAMBAHKAN STATE untuk menyimpan distributor aktif saat infinite scroll
  const [activeDistributor, setActiveDistributor] = useState<string | null>(null); 
  
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const openSearch = async (
    nextPage = 1, 
    manualText: string | null = null, 
    kode_dist: string | null = null
  ) => {
    if (loadingSearch || isFetchingMore) return;

    // Logika menentukan kata kunci teks
    const keyword =
      nextPage === 1
        ? (manualText !== null ? manualText.trim() : activeSearch)
        : activeSearch;

    // 2. LOGIKA MENENTUKAN KODE DISTRIBUTOR (Mirip logika keyword teks)
    // Jika nextPage === 1, pakai kode_dist baru (bisa string/null). 
    // Jika nextPage > 1 (scroll kebawah), tetap pakai distributor yang tersimpan di state aktif.
    const currentDistributor = 
      nextPage === 1 
        ? kode_dist 
        : activeDistributor;

    if (nextPage === 1) {
      setActiveSearch(keyword);
      setActiveDistributor(currentDistributor);
      setBarang([]);
      setPage(1);
      setLastPage(1);
      setLoadingSearch(true);
    } else {
      if (nextPage > lastPage) return;
      setIsFetchingMore(true);
    }

    try {
      if (!token) {
        handleLogout();
        Alert.alert('Sesi Berakhir');
        return;
      }

      // 3. OPER PARAMETER currentDistributor ke service API kamu
      const res = await searchProdukService(
        apiUrl,
        token,
        keyword,
        currentDistributor,
        nextPage,
      );

      const { data, meta } = res.data;

      setBarang(prev =>
        nextPage === 1 ? data : [...prev, ...data]
      );

      setPage(meta.current_page);
      setLastPage(meta.last_page);
    } catch (error: any) {
      if (error.response?.status === 401) {
        handleLogout();
        Alert.alert('Sesi Berakhir', 'Silahkan login kembali.');
      } else {
        const errorMessage = error.response?.data?.message || "Gagal mengambil data.";
        console.error('Gagal ambil data: ', errorMessage);
      }
    } finally {
      setLoadingSearch(false);
      setIsFetchingMore(false);
    }
  };

  return {
    barang,
    page,
    lastPage,
    loadingSearch,
    isFetchingMore,
    openSearch,
  };
}