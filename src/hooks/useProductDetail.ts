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
  
  // PERUBAHAN: State untuk menangkap nilai dropdown combo box (3 / Selesai)
  const [statusTanda, setStatusTanda] = useState(''); 

  const [loadingSimpan, setLoadingSimpan] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);

  const handleAdd = () => {
    if (!simpanData) {
      Alert.alert("Error", "Pilih jenis penyimpanan (Gudang ADL atau CV) terlebih dahulu.");
      return;
    }

    if (!qty || !satuan) {
      Alert.alert("Error", "Isi Qty dan pilih Satuan terlebih dahulu.");
      return;
    }
    // if ( parseFloat(qty) < 1 ) {
    //   Alert.alert("Error", "Isi Qty harus lebih dari 0.");
    //   return;
    // }

    const existingIndex = stokList.findIndex(item => item.satuan === satuan);

    if (existingIndex > -1) {
      const newList = [...stokList];
      newList[existingIndex].qty = (parseFloat(newList[existingIndex].qty) + parseFloat(qty)).toString();
      setStokList(newList);
    } else {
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

  const handleSimpan = async (kode_barang: string) => {
    if (stokList.length === 0) {
      Alert.alert("Error", "List stok fisik masih kosong.");
      return;
    }

    const formatStokList = stokList.map((item) => ({
      satuan: item.satuan,
      qty: parseFloat(item.qty)
    }));

    setLoadingSimpan(true);
    try {
      await axios.post(`${apiUrl}/simpan`, {
        nama_toko: user?.level_user ?? 'Toko Pusat',
        opr: user?.nama,
        kode_barang,
        stok_list: formatStokList,
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      Alert.alert("Sukses", "Data stok berhasil disimpan.");
      setIsModalVisible_search(false);
      setStokList([]);
      setSimpanQTY('');
      setStatusTanda(''); // Reset pilihan
    } catch (err: any) {
      console.log(err.message);
      Alert.alert("Error", "Gagal menyimpan data.");
    } finally {
      setLoadingSimpan(false);
    }
  };

  const handleUpdate = async (kode_barang: string) => {
    if (stokList.length === 0) {
      Alert.alert("Error", "List stok fisik masih kosong.");
      return;
    }

    if (!simpanData) {
      Alert.alert("Error", "Pilih jenis penyimpanan (Gudang ADL atau CV) terlebih dahulu.");
      return;
    }

    if(kode_barang === ''){
      Alert.alert("Error", "Kode barang tidak valid.");
      return;
    }

    // PERUBAHAN: Validasi keamanan jika somehow tombol tembus diklik
    if (statusTanda === '') {
      Alert.alert("Error", "Harap pilih status (3 atau Selesai) sebelum melakukan Update.");
      return;
    }

    setLoadingUpdate(true);
    try {
      await axios.post(`${apiUrl}/update`, {
        nama_toko: user?.level_user ?? 'Toko Pusat',
        opr: user?.nama,
        kode_barang,
        stok_list: stokList,
        selected_save: simpanData,
        // PERUBAHAN: Mengirimkan nilai dropdown ke API (berisi "3" atau "selesai")
        status_tanda: statusTanda 
        
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      Alert.alert("Sukses", "Data stok berhasil diperbarui.");
      setIsModalVisible_search(false);
      setStokList([]);
      setSimpanQTY('');
      setStatusTanda(''); // PERUBAHAN: Kosongkan kembali status setelah update berhasil
    } catch (err: any) {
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
        Alert.alert("Validasi Gagal", err.response.data.message);
      } else {
        const errorMessage = err.response?.data?.message || "Gagal mengambil data produk.";
        Alert.alert('Error', errorMessage);
      }
    } finally {
      setloadingSearchSelect(false);
      setLoadingItem(null);
    }
  };

  // PERUBAHAN: Jangan lupa return statusTanda dan setStatusTanda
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
    statusTanda, 
    setStatusTanda,
    handleAdd,
    handleEdit,
    handleDelete,
    handleSimpan,
    handleUpdate,
    loadingSimpan,
    loadingUpdate
  };
}