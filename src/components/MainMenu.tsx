import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, Modal, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/styles';
import { UserData } from '../types/user';

// Komponen & Hooks
import { useProductDetail } from '../hooks/useProductDetail';
import { useScanner } from '../hooks/useScanner';
import CameraScanner from './CameraScanner';
import ProductDetailModal from './ProductDetailModal';
import SearchPanel from './SearchPanel';

interface Props {
  user: UserData;
  logout: () => void;
  searchProduk: any;
  apiUrl: string;
  token: string | null;
}

export default function MainMenu({ user, logout, searchProduk, apiUrl, token }: Props) {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [scanBarcode, setScanBarcode] = useState<string | null>(null);
  // --- INTEGRASI HOOKS ---
  // Semua state dan fungsi logika dipusatkan di sini
  const {
    handleViewDetail,
    loadingSearchSelect,
    loadingItem,
    searchItem,
    isModalVisible_search,
    setIsModalVisible_search,
    qty,
    setQty,
    satuan,
    setSatuan,
    simpanData,
    setSimpanQTY,
    stokList,
    setStokList,
    statusTanda,
    setStatusTanda,
    handleAdd,
    handleEdit,
    handleDelete,
    handleSimpan,
    handleUpdate,
    loadingSimpan,
    loadingUpdate,
  } = useProductDetail(user, apiUrl, token, logout);

  const {
    scan,
    kodeBarang,
    scannedItem,
    loading,
    resetScan,
  } = useScanner(apiUrl, token);

  useEffect(() => {
    if (kodeBarang) {
      handleViewDetail(kodeBarang);
      resetScan();
    }
  }, [kodeBarang]);

useEffect(() => {
  const backAction = () => {
    // Jika kamera sedang aktif, tekan back untuk tutup kamera
    if (isCameraActive) {
      setIsCameraActive(false);
      return true; // Berhenti di sini (tidak keluar aplikasi)
    }
    
    // Jika panel pencarian aktif, tekan back untuk tutup pencarian
    if (isSearchActive) {
      setIsSearchActive(false);
      return true;
    }

    // Jika di menu utama, biarkan fungsi default (biasanya keluar/minimize)
    return false;
  };

  const backHandler = BackHandler.addEventListener(
    'hardwareBackPress',
    backAction
  );

  return () => backHandler.remove(); // Cleanup saat komponen unmount
}, [isCameraActive, isSearchActive]); // Re-run effect saat state berubah

  return (
    <>
      {(loading || loadingItem) && (
        <Modal transparent={true} animationType="none" visible={true}>
          <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)' // Background redup
          }}>
            <View style={{
              padding: 20,
              backgroundColor: '#fff',
              borderRadius: 10,
              flexDirection: 'row',
              alignItems: 'center'
            }}>
              <ActivityIndicator size="large" color="#0b5d3b" />
              <Text style={{ marginLeft: 15, fontWeight: '500' }}>Memproses Barang...</Text>
            </View>
          </View>
        </Modal>
      )}
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        
        {/* MENU UTAMA (Tampil jika kamera & search tidak aktif) */}
        {!isCameraActive && !isSearchActive && (
          <View style={styles.centered}>
            <View style={styles.menu_card}>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: '#0b5d3b' }]}
                onPress={() => setIsCameraActive(true)}
              >
                <Ionicons name="scan-outline" size={50} style={{ marginBottom: 10, alignSelf: 'center' }} color="#fff" />
                <Text style={styles.btnText}>Scan Barcode</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.menu_card}>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: '#4e8cbe' }]}
                onPress={() => {
                  setIsSearchActive(true);
                  searchProduk.openSearch(1, "", "");
                }}
              >
                <Ionicons name="search-outline" size={50} style={{ marginBottom: 10, alignSelf: 'center' }} color="#fff" />
                <Text style={styles.btnText}>Cari Barang</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* LAYAR CAMERA SCANNER */}
        {isCameraActive && (
          <CameraScanner 
            onClose={() => setIsCameraActive(false)} 
            onScanSuccess={async (kode) => {
              setIsCameraActive(false); // Tutup kamera setelah dapat kode
              scan(kode);
              // handleViewDetail(kode);
            }} 
          />
        )}

        {/* LAYAR PANEL PENCARIAN */}
        {isSearchActive && (
          <SearchPanel
            searchProduk={searchProduk}
            apiUrl={apiUrl}
            token={token}
            onClose={() => setIsSearchActive(false)}
            handleViewDetail={handleViewDetail}
            loadingSearchSelect={loadingSearchSelect}
            loadingItem={loadingItem}
          />
        )}

        {/* MODAL DETAIL PRODUK & INPUT STOK */}
        <ProductDetailModal
          visible={isModalVisible_search}
          onClose={() => {
            setIsModalVisible_search(false);
            setStokList([]); // Reset list stok fisik saat modal ditutup agar bersih
          }}
          searchItem={searchItem}
          user={user}
          qty={qty}
          setQty={setQty}
          satuan={satuan}
          setSatuan={setSatuan}
          simpanData={simpanData}
          setSimpanQTY={setSimpanQTY}
          stokList={stokList}
          statusTanda={statusTanda}
          setStatusTanda={setStatusTanda}
          handleAdd={handleAdd}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          handleSimpan={handleSimpan}
          handleUpdate={handleUpdate}
          loadingSimpan={loadingSimpan}
          loadingUpdate={loadingUpdate}
        />
      </View>

      {/* FOOTER LOGOUT */}
      {!isCameraActive && !isSearchActive && (
        <View style={{ padding: 10 }}>
          <TouchableOpacity onPress={logout} style={styles.btn_logout}>
            <Text style={{ color: 'white', fontWeight: '600' }}>Logout</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
    </>
  );
}