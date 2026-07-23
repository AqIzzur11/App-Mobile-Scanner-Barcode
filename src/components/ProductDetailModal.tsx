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
  qty: string;
  setQty: (val: string) => void;
  satuan: string;
  setSatuan: (val: string) => void;
  simpanData: string;
  setSimpanQTY: (val: string) => void;
  stokList: any[];
  // PERUBAHAN: Tambahan Props untuk Status Tanda
  statusTanda: string;
  setStatusTanda: (val: string) => void;
  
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
                    onChangeText={(val) => {
                        const formattedVal = val.replace(',', '.');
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
                      style={{ height: 50, color: '#000000'}}
                    >
                      <Picker.Item label="Satuan" value="" color="#999" />
                      {item.satuan_produk?.map((s: any, idx: number) => (
                        <Picker.Item key={idx} label={s.satuan} value={s.satuan}  />
                      ))}
                    </Picker>
                  </View>
                </View>
                
                <View style={{ flexDirection: 'row', marginTop: 30, gap: 10, alignItems: 'center' }}>
                  
                  <View style={{ flex: 10, borderWidth: 1, borderColor: props.stokList.length > 0 ? '#eee' : '#ccc', backgroundColor: props.stokList.length > 0 ? '#f9f9f9' : '#fff', borderRadius: 8, justifyContent: 'center', height: 50 }}>
                    <Picker
                      enabled={props.stokList.length === 0} 
                      selectedValue={props.simpanData}
                      onValueChange={(val) => props.setSimpanQTY(val)}
                      style={{ height: 50, color: props.stokList.length > 0 ? '#999' : '#000000' }}
                    >
                      <Picker.Item label="Pilih Jenis Update" value="" color="#999" />
                      <Picker.Item key="adl" label="Gudang ADL" value="adl" />
                      <Picker.Item key="cv" label="Gudang CV" value="cv" />
                    </Picker>
                  </View>

                  <TouchableOpacity 
                    style={[styles.btn, { backgroundColor: '#0b5d3b', flex: 8, height: 50, justifyContent: 'center', alignItems: 'center', borderRadius: 8 }]} 
                    onPress={props.handleAdd}
                  >
                    <Text style={styles.btnText}>+ Tambah</Text>
                  </TouchableOpacity>

                </View>
              </View>

              {/* TABLE LIST FISIK */}
              {props.stokList.length > 0 && (
                <View style={{ marginTop: 20 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <Text style={{ fontWeight: 'bold' }}>Stok Fisik Saat Ini:</Text>
                    <Text style={{ fontSize: 12, fontStyle: 'italic', color: '#666' }}>Mode: {props.simpanData.toUpperCase()}</Text>
                  </View>
                  
                  {props.stokList.map((stok, index) => {
                    let systemQtyStr = "0";
                    if (props.simpanData === 'adl') {
                      systemQtyStr = item.satuan_produk?.find((s: any) => s.satuan === stok.satuan)?.qty || "0";
                    } else if (props.simpanData === 'cv') {
                      systemQtyStr = item.satuan_produk_pajak?.find((s: any) => s.satuan === stok.satuan)?.qty || "0";
                    }
                    
                    const systemQty = parseFloat(systemQtyStr);
                    const fisikQty = parseFloat(stok.qty);
                    const selisih = fisikQty - systemQty;
                    const selisihText = selisih > 0 ? `+${selisih}` : `${selisih}`;
                    const selisihColor = selisih < 0 ? '#d9534f' : selisih > 0 ? '#5cb85c' : '#777';

                    return (
                      <View key={index} style={{ paddingVertical: 10, borderBottomWidth: 0.5, borderColor: '#ddd' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Text style={{ flex: 2, fontWeight: 'bold' }}>{stok.satuan}</Text>
                          <Text style={{ flex: 1, textAlign: 'center', fontWeight: 'bold', fontSize: 16 }}>{stok.qty}</Text>
                          <View style={{ flex: 2, flexDirection: 'row', justifyContent: 'flex-end', gap: 15 }}>
                            <TouchableOpacity onPress={() => props.handleEdit(index)}><Text style={{ color: 'blue' }}>Edit</Text></TouchableOpacity>
                            <TouchableOpacity onPress={() => props.handleDelete(index)}><Text style={{ color: 'red' }}>Hapus</Text></TouchableOpacity>
                          </View>
                        </View>
                        
                        <View style={{ flexDirection: 'row', marginTop: 5 }}>
                          <Text style={{ fontSize: 12, color: '#666' }}>Sistem: {systemQty}  |  </Text>
                          <Text style={{ fontSize: 12, fontWeight: 'bold', color: selisihColor }}>
                            Selisih: {selisihText}
                          </Text>
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}

              {/* TOMBOL AKSI AKHIR */}
                {props.user?.jabatan !== 'kasir' && (
                  <View style={{ flexDirection: 'row', marginTop: 30, gap: 10, alignItems: 'center' }}>
                    
                    {/* PERUBAHAN: Combo box untuk Status Update */}
                    <View style={{ flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, height: 50, justifyContent: 'center' }}>
                      <Picker
                        selectedValue={props.statusTanda}
                        onValueChange={(val) => props.setStatusTanda(val)}
                        style={{ height: 50, color: '#000' }}
                      >
                        <Picker.Item label="Pilih Status" value="" color="#999" />
                        <Picker.Item label="3" value="3" />
                        <Picker.Item label="Selesai" value="selesai" />
                      </Picker>
                    </View>

                    {/* PERUBAHAN: Tombol Update dengan kondisi disabled */}
                    <TouchableOpacity 
                      style={[
                        styles.btn, 
                        { 
                          flex: 1, 
                          height: 50, 
                          justifyContent: 'center',
                          // Jika belum dipilih, warna tombol jadi abu-abu
                          backgroundColor: (props.loadingUpdate || props.statusTanda === '') ? '#e0e0e0' : '#ffc107' 
                        }
                      ]} 
                      onPress={() => props.handleUpdate?.(item.kode_barang)}
                      disabled={props.loadingUpdate || props.statusTanda === ''}
                    >
                      <Text style={{ 
                        // Warna teks berubah sesuai state tombol
                        color: (props.loadingUpdate || props.statusTanda === '') ? '#999' : '#000', 
                        textAlign: 'center', 
                        fontWeight: 'bold', 
                        fontSize: 16 
                      }}>
                        {props.loadingUpdate ? 'Menyimpan...' : 'Update'}
                      </Text>
                    </TouchableOpacity>

                </View>
                )}
            </View>
          )}
        />
      </View>
      </SafeAreaView>
    </Modal>
  );
}