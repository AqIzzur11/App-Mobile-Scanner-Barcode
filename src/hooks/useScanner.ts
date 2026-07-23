import axios from 'axios';
import { useRef, useState } from 'react';
import { Alert } from 'react-native';

export const useScanner = (apiUrl: string, token: string | null) => {
  const [scanned, setScanned] = useState(false);
  const [kodeBarang, setKodeBarang] = useState<string | null>(null);
  const [scannedItem, setScannedItem] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scan = async (barcode: string) => {
    if (scanned || !token) return;

    setScanned(true);
    setLoading(true);

    try {
      const res = await axios.post(
        `${apiUrl}/scan`,
        { barcode },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const itemData = res.data;
      // const itemData = Array.isArray(res.data) ? res.data : [res.data];

      if (!itemData || !itemData.kode_barang) {
        Alert.alert('Info', 'Data barang tidak lengkap.');
        return;
      }

      setScannedItem([itemData]);
      setKodeBarang(itemData.kode_barang);
      // if (itemData.length === 0) {
      //   Alert.alert('Barang Tidak Ditemukan');
      //   return;
      // }

      // setScannedItem(itemData);
      // setKodeBarang(itemData[0].kode_barang);
    } catch (error : any) {
      // 1. Ambil pesan dari Laravel jika ada
      const serverMessage = error.response?.data?.message;
      // 2. Ambil pesan validasi Laravel (jika input kosong/salah)
      const validationErrors = error.response?.data?.errors;

      let displayMessage = 'Terjadi kesalahan saat memindai barcode.';

      if (serverMessage) {
        displayMessage = serverMessage; // Misal: "Kode Barcode tidak ditemukan"
      } else if (validationErrors) {
        displayMessage = Object.values(validationErrors).flat().join('\n');
      } else if (error.message) {
        displayMessage = error.message;
      }

      Alert.alert('Scan Gagal', displayMessage);
      console.error('Error detail:', error.response?.data || error.message);
    } finally {
      setLoading(false);
      timerRef.current = setTimeout(() => {
        setScanned(false);
      }, 2000);
    }
  };

  const resetScan = () => {
    setKodeBarang(null);
    setScannedItem(null);
  };

  // console.log(kodeBarang);
  
  return {
    scan,
    kodeBarang,
    scannedItem,
    loading,
    resetScan,
  };
};
