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
  
  const [activeDistributor, setActiveDistributor] = useState<string | null>(null); 
  const [activeStatusTanda, setActiveStatusTanda] = useState<string | null>(null); 
  
  // PERUBAHAN 1: State untuk menyimpan status belum opname saat pagination
  const [activeBelumOpname, setActiveBelumOpname] = useState<boolean>(false); 
  
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const openSearch = async (
    nextPage = 1, 
    manualText: string | null = null, 
    kode_dist: string | null = null,
    status_tanda: string | null = null,
    belum_opname: boolean = false // PERUBAHAN 2: Parameter tambahan
  ) => {
    if (loadingSearch || isFetchingMore) return;

    const keyword = nextPage === 1 ? (manualText !== null ? manualText.trim() : activeSearch) : activeSearch;
    const currentDistributor = nextPage === 1 ? kode_dist : activeDistributor;
    const currentStatusTanda = nextPage === 1 ? status_tanda : activeStatusTanda;
    
    // PERUBAHAN 3: Logika status belum_opname
    const currentBelumOpname = nextPage === 1 ? belum_opname : activeBelumOpname;

    if (nextPage === 1) {
      setActiveSearch(keyword);
      setActiveDistributor(currentDistributor);
      setActiveStatusTanda(currentStatusTanda); 
      setActiveBelumOpname(currentBelumOpname); // Simpan state boolean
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

      // PERUBAHAN 4: Kirim currentBelumOpname ke service
      const res = await searchProdukService(
        apiUrl,
        token,
        keyword,
        currentDistributor,
        currentStatusTanda,
        currentBelumOpname, // <-- Pastikan file produkService.ts menangkap parameter ini
        nextPage,
      );

      const { data, meta } = res.data;

      setBarang(prev => nextPage === 1 ? data : [...prev, ...data]);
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
    barang, page, lastPage, loadingSearch, isFetchingMore, openSearch,
  };
}