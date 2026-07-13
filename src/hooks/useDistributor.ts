import axios from 'axios';
import { useEffect, useState } from 'react';

export const useDistributor = (apiUrl: string, token: string | null) => {
  const [listDistributor, setListDistributor] = useState<any[]>([]);
  const [loadingDistributor, setLoadingDistributor] = useState(false);

  const fetchDataDistributor = async () => {
    // Cegah eksekusi jika apiUrl atau token belum tersedia
    if (!apiUrl || !token) return;
    // console.log(apiUrl, token);
    
    setLoadingDistributor(true);
    try {
      const res = await axios.get(
        `${apiUrl}/get-distributor`, // Pastikan path-nya sesuai
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (res.data && res.data.status === 'success') {
        setListDistributor(res.data.data);
      }
    } catch (error: any) {
      // Penanganan error mirip seperti di useScanner
      const serverMessage = error.response?.data?.message;
      let displayMessage = 'Terjadi kesalahan saat mengambil data distributor.';
      
      if (serverMessage) {
        displayMessage = serverMessage;
      } else if (error.message) {
        displayMessage = error.message;
      }

      console.error('Error detail distributor:', error.response?.data || error.message);
      // Buka komentar Alert di bawah jika ingin error-nya muncul sebagai pop-up
      // Alert.alert('Gagal Memuat Distributor', displayMessage);
    } finally {
      setLoadingDistributor(false);
    }
  };

  useEffect(() => {
    fetchDataDistributor();
  }, [apiUrl, token]); // Re-fetch jika apiUrl atau token berubah dari null ke isi

  return { 
    listDistributor, 
    loadingDistributor 
  };
};