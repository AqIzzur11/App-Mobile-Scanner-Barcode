import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useDistributor } from '../hooks/useDistributor';
import { styles } from '../styles/styles';
import { Barang } from '../types/produk';

interface Props {
  searchProduk: {
    barang: Barang[];
    page: number;
    lastPage: number;
    isFetchingMore: boolean;
    loadingSearch: boolean;
    openSearch: (page?: number, keyword?: string | null, distributor?: string) => void; 
  };
  apiUrl: string;
  token: string | null;
  onClose: () => void;
  handleViewDetail?: (kode: string) => void;
  loadingSearchSelect?: boolean;
  loadingItem?: string | null;
}

export default function SearchPanel({ searchProduk, apiUrl, token, onClose, handleViewDetail, loadingSearchSelect, loadingItem }: Props) {
  const [keyword, setKeyword] = useState('');
  const [distributor, setDistributor] = useState(''); // Menyimpan KODE distributor terpilih
  const [distributorName, setDistributorName] = useState(''); // Menyimpan NAMA distributor terpilih untuk UI
  
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isDistModalVisible, setIsDistModalVisible] = useState(false); // State untuk modal Select2 distributor
  const [searchDistText, setSearchDistText] = useState(''); // State input pencarian distributor

  // Panggil custom hook distributor
  const { listDistributor, loadingDistributor } = useDistributor(apiUrl, token);
  
  useEffect(() => {
    searchProduk.openSearch(1, null);
  }, []); 

  const handleSearch = () => {
    searchProduk.openSearch(1, keyword, distributor); 
    setIsFilterVisible(false); 
  };

  // Filter list distributor berdasarkan teks pencarian ala Select2
  const filteredDistributors = listDistributor.filter(item => 
    item.nama_dist.toLowerCase().includes(searchDistText.toLowerCase())
  );

  return (
    <View style={[styles.SearchContainer, { flex: 1 }]}>
      {/* Header Utama */}
      <View style={styles.SearchRow}>
        <View style={[styles.menu_cardContainer, { flex: 2 }]}>
          <Text style={styles.subtitle}>List Barang</Text>
        </View>
        <View style={styles.menu_cardContainer}>
          <View style={styles.rataKanan}>
            <TouchableOpacity style={styles.btnCancelSearch} onPress={onClose}>
              <Text style={{ color: '#fff' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Tabel Utama List Barang */}
      <View style={[styles.tableWrapper, { flex: 1 }]}>
        <View style={styles.tableHeader}>
          <Text style={[styles.headerText, { flex: 1 }]}>Kode</Text>
          <Text style={[styles.headerText, styles.textLeft, { flex: 2 }]}>Nama Barang</Text>
          
          <TouchableOpacity 
            style={[styles.btnFilterHeader,{marginRight: 5}]} 
            onPress={() => setIsFilterVisible(true)}
          >
            <Ionicons name="filter" size={15} color="white" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.btnFilterHeader, {marginRight: 10}]} 
            onPress={() => {
              setKeyword('');
              setDistributor('');
              setDistributorName('');
              searchProduk.openSearch(1, ""); 
              setIsFilterVisible(false);
            }}
          >
            <Ionicons name="refresh-outline" size={15} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.tableBody}>
          {searchProduk.loadingSearch && searchProduk.barang.length === 0 ? (
            <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
          ) : (
            <FlatList
              data={searchProduk.barang}
              keyExtractor={(item, index) => item.kode_barang + index.toString()}
              onEndReached={() => {
                if (!searchProduk.isFetchingMore && searchProduk.page < searchProduk.lastPage) {
                  searchProduk.openSearch(searchProduk.page + 1);
                }
              }}
              onEndReachedThreshold={0.5}
              renderItem={({ item }) => (
                <View style={styles.tableRow}>
                  <TouchableOpacity style={{ flex: 1 }} onPress={() => handleViewDetail?.(item.kode_barang)}>
                    <Text style={styles.rowText}>{item.kode_barang}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={{ flex: 3 }} onPress={() => handleViewDetail?.(item.kode_barang)}>
                    <Text style={[styles.rowText, { textAlign: 'left' }]}>{item.nama_barang}</Text>
                  </TouchableOpacity>
                  <View style={{ width: 40, justifyContent: 'center', alignItems: 'center' }}>
                    {loadingSearchSelect && loadingItem === item.kode_barang && (
                      <ActivityIndicator size="small" color="#020202ff" />
                    )}
                  </View>
                </View>
              )}
              ListFooterComponent={searchProduk.isFetchingMore ? <ActivityIndicator size="small" color="#007AFF" style={{ marginVertical: 10 }} /> : null}
              ListEmptyComponent={!searchProduk.loadingSearch ? <Text style={{ textAlign: 'center', marginTop: 20, color: '#999' }}>Barang tidak ditemukan</Text> : null}
            />
          )}
        </View>
      </View>

      {/* ========================================================= */}
      {/* 1. MODAL UTAMA: FILTER BOTTOM SHEET */}
      {/* ========================================================= */}
      <Modal
        visible={isFilterVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsFilterVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Pencarian</Text>
              <TouchableOpacity onPress={() => setIsFilterVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Nama Barang</Text>
            <TextInput
              style={styles.input_cari}
              placeholder="Masukkan nama barang..."
              placeholderTextColor="#999"
              value={keyword}
              onChangeText={setKeyword}
              returnKeyType="search"
              onSubmitEditing={handleSearch}
            />

            <Text style={styles.inputLabel}>Distributor</Text>
            {/* Tombol pemicu Select2 Dropdown */}
            <TouchableOpacity 
              style={styles.comboBoxPlaceholder} 
              onPress={() => {
                setSearchDistText(''); // Reset teks pencarian internal dropdown
                setIsDistModalVisible(true);
              }}
            >
              {loadingDistributor ? (
                <ActivityIndicator size="small" color="#007AFF" />
              ) : (
                <View style={localStyles.selectTriggerRow}>
                  <Text style={{ color: distributorName ? '#333' : '#767676', flex: 1 }}>
                    {distributorName ? distributorName : '-- Pilih Distributor --'}
                  </Text>
                  <Ionicons name="chevron-down" size={16} color="#767676" />
                </View>
              )}
            </TouchableOpacity>

            <View style={styles.actionRow}>
              <TouchableOpacity 
                style={styles.btnReset} 
                onPress={() => {
                  setKeyword('');
                  setDistributor('');
                  setDistributorName('');
                  searchProduk.openSearch(1, "", ""); 
                  setIsFilterVisible(false);
                }}
              >
                <Text style={styles.textReset}>Reset</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.btnApply} onPress={handleSearch}>
                <Text style={styles.textApply}>Terapkan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ========================================================= */}
      {/* 2. MODAL DROPDOWN SELECT2: UNTUK SEARCH DISTRIBUTOR */}
      {/* ========================================================= */}
      <Modal
        visible={isDistModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setIsDistModalVisible(false)}
      >
        <View style={localStyles.distModalOverlay}>
          <View style={localStyles.distContainer}>
            <View style={localStyles.distHeader}>
              <Text style={localStyles.distTitle}>Cari Distributor</Text>
              <TouchableOpacity onPress={() => setIsDistModalVisible(false)}>
                <Ionicons name="close" size={22} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Input Search Internal Distributor */}
            <View style={localStyles.searchBoxRow}>
              <Ionicons name="search" size={16} color="#999" style={{ marginRight: 8 }} />
              <TextInput
                style={localStyles.distSearchInput}
                placeholder="Ketik nama distributor..."
                placeholderTextColor="#999"
                value={searchDistText}
                onChangeText={setSearchDistText}
              />
            </View>

            {/* List Pilihan Distributor */}
            <FlatList
              data={filteredDistributors}
              keyExtractor={(item, index) => item.kode_dist + index}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={[
                    localStyles.distItem,
                    distributor === item.kode_dist && localStyles.distItemActive
                  ]}
                  onPress={() => {
                    setDistributor(item.kode_dist);
                    setDistributorName(item.nama_dist);
                    setIsDistModalVisible(false); // Tutup dropdown pencarian
                  }}
                >
                  <Text style={[
                    localStyles.distItemText,
                    distributor === item.kode_dist && localStyles.distItemTextActive
                  ]}>
                    {item.nama_dist}
                  </Text>
                  {distributor === item.kode_dist && (
                    <Ionicons name="checkmark" size={18} color="#007AFF" />
                  )}
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <Text style={localStyles.emptyText}>Distributor tidak ditemukan</Text>
              }
              style={{ maxHeight: 300 }} // Batasi tinggi dropdown agar tidak merusak layout screen
            />

            {/* Opsi Untuk Mengosongkan Pilihan */}
            <TouchableOpacity 
              style={localStyles.clearSelectionBtn}
              onPress={() => {
                setDistributor('');
                setDistributorName('');
                setIsDistModalVisible(false);
              }}
            >
              <Text style={{ color: '#dc2626', fontWeight: 'bold' }}>Hapus Pilihan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

// Tambahkan styles lokal khusus komponen Select2
const localStyles = StyleSheet.create({
  selectTriggerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 4
  },
  distModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  distContainer: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  distHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  distTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333'
  },
  searchBoxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    height: 40,
    backgroundColor: '#f9f9f9'
  },
  distSearchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    padding: 0 // hapus padding bawaan android
  },
  distItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  distItemActive: {
    backgroundColor: '#e6f2ff'
  },
  distItemText: {
    fontSize: 14,
    color: '#333'
  },
  distItemTextActive: {
    color: '#007AFF',
    fontWeight: 'bold'
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginVertical: 20,
    fontSize: 14
  },
  clearSelectionBtn: {
    marginTop: 10,
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee'
  }
});