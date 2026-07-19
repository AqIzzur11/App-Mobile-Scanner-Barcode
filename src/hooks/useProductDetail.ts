import axios from 'axios';
import { useState } from 'react';
import { Alert } from 'react-native';


interface StokFisik {
  satuan: string;
  qty: string;
}

export function useProductDetail(
  user: any,
  apiUrl: string,
  token: string | null,
  handleLogout: () => void
) {
  const [loadingSearchSelect, setloadingSearchSelect] = useState(false);
  const [loadingItem, setLoadingItem] = useState<string | null>(null);
  const [searchItem, setSearchItem] = useState<any[]>([]);
  const [isModalVisible_search, setIsModalVisible_search] = useState(false);

  const [stokList, setStokList] = useState<any[]>([]);
  const [qty, setQty] = useState('');
  const [satuan, setSatuan] = useState('');
  const [simpanData, setSimpanQTY] = useState('');
  const [loadingSimpan, setLoadingSimpan] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);

    // Logika Tambah ke List
const handleAdd = () => {
  if (!qty || !satuan) {
    Alert.alert("Error", "Isi Qty dan pilih Satuan terlebih dahulu.");
    return;
  }

  // Cek apakah satuan sudah ada di list
  const existingIndex = stokList.findIndex(item => item.satuan === satuan);

  if (existingIndex > -1) {
    // Jika ada, jumlahkan qty-nya
    const newList = [...stokList];
    newList[existingIndex].qty = (parseFloat(newList[existingIndex].qty) + parseFloat(qty)).toString();
    setStokList(newList);
  } else {
    // Jika belum ada, tambah baris baru
    setStokList([...stokList, { satuan, qty }]);
  }

  setQty('');
  setSatuan('');
};

  const handleDelete = (index: number) => {
    const newList = [...stokList];
    newList.splice(index, 1);
    setStokList(newList);
  };

  const handleEdit = (index: number) => {
    const item = stokList[index];
    setQty(item.qty.toString());
    setSatuan(item.satuan);
    handleDelete(index);
  };

    // Fungsi Simpan ke Database
  const handleSimpan = async (kode_barang: string) => {
    if (stokList.length === 0) {
      Alert.alert("Error", "List stok fisik masih kosong.");
      return;
    }

    const formatStokList = stokList.map((item) => ({
      satuan: item.satuan,
      qty: parseFloat(item.qty) // Pastikan qty disimpan sebagai angka
    }));

    setLoadingSimpan(true);
    try {
      console.log(formatStokList);
      
      await axios.post(`${apiUrl}/simpan`, {
        nama_toko: user?.level_user ?? 'Toko Pusat',
        opr: user?.nama,
        kode_barang,
        stok_list: formatStokList,
        
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      Alert.alert("Sukses", "Data stok berhasil disimpan.");
      setIsModalVisible_search(false);
      setStokList([]);
    } catch (err : any) {
      console.log(err.message);
      Alert.alert("Error", "Gagal menyimpan data.");
    } finally {
      setLoadingSimpan(false);
    }
  };

  const handleUpdate = async (kode_barang: string) => {
    // console.log('kode_barang: ' + kode_barang);
    
    if (!simpanData) {
      Alert.alert("Error", "Jenis simpan belum dipilih.");
      return;
    }

    if (stokList.length === 0) {
      Alert.alert("Error", "List stok fisik masih kosong.");
      return;
    }

    if(kode_barang === ''){
      Alert.alert("Error", "Kode barang tidak valid.");
      return;
    }
    setLoadingUpdate(true);
    try {
      await axios.post(`${apiUrl}/update`, {
        nama_toko: user?.level_user ?? 'Toko Pusat',
        opr: user?.nama,
        kode_barang,
        stok_list: stokList,
        selected_save : simpanData
        
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      Alert.alert("Sukses", "Data stok berhasil diperbarui.");
      setIsModalVisible_search(false);
      setStokList([]);
    } catch (err : any) {
      const errorMessage = err.response?.data?.message || "Gagal memperbarui data.";
      console.log(errorMessage);
      Alert.alert("Error", errorMessage);
    } finally {
      setLoadingUpdate(false);
    }
  };

  const handleViewDetail = async (kode_barang: string) => {
    setSearchItem([]);
    if (!kode_barang){
      Alert.alert('Informasi', 'Kode Barang tidak boleh kosong');
      return;
    }

    setLoadingItem(kode_barang);
    setloadingSearchSelect(true);
    
    try {
      const res = await axios.post(
        `${apiUrl}/display/produk/req`,
        { kode_barang: kode_barang },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Normalisasi data
      const itemData = Array.isArray(res.data) ? res.data : [res.data];

      if (itemData.length > 0) {
        setSearchItem(itemData);
        setIsModalVisible_search(true);
      } else {
        Alert.alert('Informasi', 'Barang Tidak Ditemukan');
      }
    } catch (err: any) {
      if (err.response && err.response.status === 401) {
        handleLogout();
        Alert.alert("Sesi Berakhir", "Silahkan login kembali.");
      } else if (err.response && err.response.status === 422) {
        // Menangkap error dari Validator Laravel
        Alert.alert("Validasi Gagal", err.response.data.message);
      } else {
        // console.log(err.response.status);
        // console.log(err.message);
        const errorMessage = err.response?.data?.message || "Gagal mengambil data produk.";
        Alert.alert('Error', errorMessage);
      }
    } finally {
      setloadingSearchSelect(false);
      setLoadingItem(null);
    }
  };

return {
    handleViewDetail,
    loadingSearchSelect,
    loadingItem,
    searchItem,
    isModalVisible_search,
    setIsModalVisible_search,
    qty, setQty,
    satuan, setSatuan,
    simpanData, setSimpanQTY,
    stokList, setStokList,
    handleAdd,
    handleEdit,
    handleDelete,
    handleSimpan,
    handleUpdate,
    loadingSimpan,
    loadingUpdate
  };
}