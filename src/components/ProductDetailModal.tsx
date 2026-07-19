import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import React from 'react';
import { FlatList, Modal, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/styles';

interface Props {
  visible: boolean;
  onClose: () => void;
  searchItem: any[];
  user: any;
  // State & Fungsi dari Hook
  qty: string;
  setQty: (val: string) => void;
  satuan: string;
  setSatuan: (val: string) => void;
  simpanData: string;
  setSimpanQTY: (val: string) => void;
  stokList: any[];
  handleAdd: () => void;
  handleEdit: (index: number) => void;
  handleDelete: (index: number) => void;
  handleSimpan: (kode: string) => void;
  handleUpdate?: (kode: string) => void;
  loadingSimpan: boolean;
  loadingUpdate: boolean;
}

export default function ProductDetailModal(props: Props) {
  return (
    <Modal visible={props.visible} animationType="slide" transparent={false}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.overlay, { flex: 1, padding: 20, backgroundColor: '#fff' }]}>
        {/* HEADER */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <Text style={styles.subtitle}>Detail Produk</Text>
          <TouchableOpacity onPress={props.onClose}>
            <Ionicons name="close-circle" size={35} color="red" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={props.searchItem}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={{ fontWeight: 'bold', fontSize: 12, color: '#666' }}>{item.kode_barang}</Text>
              <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>{item.nama_barang}</Text>

              {/* SISA STOK SISTEM */}
                <View style={{ backgroundColor: '#f0f0f0', padding: 10, borderRadius: 8 }}>
                  <Text style={{ fontWeight: '600', marginBottom: 5 }}>Sisa Stok ADL:</Text>
                  {item.satuan_produk?.map((s: any, idx: number) => (
                    <Text key={idx} style={{ fontSize: 13, color: '#444' }}>• {s.qty} {s.satuan}</Text>
                  ))}
                </View>
                <View style={{ backgroundColor: '#f0f0f0', padding: 10, borderRadius: 8, marginTop: 10 }}>
                  <Text style={{ fontWeight: '600', marginBottom: 5 }}>Sisa Stok CV:</Text>
                  {item.satuan_produk_pajak?.map((s: any, idx: number) => (
                    <Text key={idx} style={{ fontSize: 13, color: '#444' }}>• {s.qty} {s.satuan}</Text>
                  ))}
                </View>
              

              {/* FORM INPUT STOK FISIK */}
              <View style={{ marginTop: 20, padding: 15, borderWidth: 1, borderColor: '#eee', borderRadius: 10 }}>
                <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Input Stok Fisik:</Text>
                <View style={{ flexDirection: 'row', gap: 10 }}>
                  <TextInput
                    placeholder="Qty"
                    placeholderTextColor="#999999"
                    keyboardType="decimal-pad"
                    style={[styles.input, { flex: 2, color: '#000000' }]}
                    value={props.qty || ""}
                    // onChangeText={props.setQty}
                    onChangeText={(val) => {
                        // Ubah koma dari user menjadi titik agar valid secara teknis (JS)
                        const formattedVal = val.replace(',', '.');
                        // Validasi agar hanya angka dan satu titik yang masuk
                        if (/^\d*\.?\d*$/.test(formattedVal)) {
                          props.setQty(formattedVal);
                        }
                      }
                    }
                  />
                  <View style={{ flex: 3, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, justifyContent: 'center' }}>
                    <Picker
                      selectedValue={props.satuan}
                      onValueChange={(val) => props.setSatuan(val)}
                      // mode="dropdown"
                      // dropdownIconColor="#000000"
                      style={{ height: 50, color: '#000000'}}
                    >
                      <Picker.Item label="Satuan" value="" color="#999" />
                      {item.satuan_produk?.map((s: any, idx: number) => (
                        <Picker.Item key={idx} label={s.satuan} value={s.satuan}  />
                      ))}
                    </Picker>
                  </View>
                </View>

                <TouchableOpacity style={[styles.btn, { backgroundColor: '#0b5d3b', marginTop: 15 }]} onPress={props.handleAdd}>
                  <Text style={styles.btnText}>+ Tambah ke List</Text>
                </TouchableOpacity>
              </View>

              {/* TABLE LIST FISIK */}
              {props.stokList.length > 0 && (
                <View style={{ marginTop: 20 }}>
                  <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Stok Fisik Saat Ini:</Text>
                  {props.stokList.map((stok, index) => (
                    <View key={index} style={{ flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 0.5, borderColor: '#ddd' }}>
                      <Text style={{ flex: 2 }}>{stok.satuan}</Text>
                      <Text style={{ flex: 1, textAlign: 'center', fontWeight: 'bold' }}>{stok.qty}</Text>
                      <View style={{ flex: 2, flexDirection: 'row', justifyContent: 'flex-end', gap: 15 }}>
                        <TouchableOpacity onPress={() => props.handleEdit(index)}><Text style={{ color: 'blue' }}>Edit</Text></TouchableOpacity>
                        <TouchableOpacity onPress={() => props.handleDelete(index)}><Text style={{ color: 'red' }}>Hapus</Text></TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </View>
              )}

              {/* TOMBOL AKSI AKHIR */}
                {props.user?.jabatan !== 'kasir' && (
                  <View style={{ flexDirection: 'row', marginTop: 30, gap: 10 }}>
                      <View style={{ flex: 3, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, justifyContent: 'center' }}>
                        <Picker
                          selectedValue={props.simpanData}
                          onValueChange={(val) => props.setSimpanQTY(val)}
                          style={{ height: 50, color: '#000000' }}
                          
                        >
                          <Picker.Item label="Pilih Simpan" value="" color="#999" />
                            <Picker.Item key="adl" label="ADL" value="adl" />
                            <Picker.Item key="cv" label="CV" value="cv" />
                        </Picker>
                      </View>
                    <TouchableOpacity 
                      style={[styles.btn, { flex: 1, backgroundColor: '#ffc107' }]} 
                      onPress={() => props.handleUpdate?.(item.kode_barang)}
                      disabled={props.loadingUpdate}
                    >
                      <Text style={{ color: '#000', textAlign: 'center', fontWeight: 'bold' }}>{props.loadingUpdate ? 'Loading...' : 'Update'}</Text>
                    </TouchableOpacity>
                </View>
                )}
                {/* <TouchableOpacity 
                  style={[styles.btn, { flex: 1, backgroundColor: '#0b5d3b' }]} 
                  onPress={() => props.handleSimpan(item.kode_barang)}
                  disabled={props.loadingSimpan}
                >
                  <Text style={styles.btnText}>{props.loadingSimpan ? 'Loading...' : 'Simpan'}</Text>
                </TouchableOpacity> */}
            </View>
          )}
        />
      </View>
      </SafeAreaView>
    </Modal>
  );
}