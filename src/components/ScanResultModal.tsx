import React from 'react';
import { FlatList, Modal, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  visible: boolean;
  data: any[];
  onClose: () => void;
}

export default function ScanResultModal({ visible, data, onClose }: Props) {
  return (
    <Modal visible={visible} animationType="slide">
      <View style={{ flex: 1, padding: 20 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
            Hasil Scan
          </Text>

          <TouchableOpacity onPress={onClose}>
            <Text style={{ color: 'red' }}>Tutup</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={data}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <View style={{ paddingVertical: 10, borderBottomWidth: 1 }}>
              <Text>{item.kode_barang}</Text>
              <Text style={{ fontWeight: 'bold' }}>{item.nama_barang}</Text>
            </View>
          )}
        />
      </View>
    </Modal>
  );
}
