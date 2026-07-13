import React from 'react';
import { Button, Modal, StyleSheet, Text, TextInput, View } from 'react-native';

interface Props {
  visible: boolean;
  tempIp: string;
  setTempIp: (v: string) => void;
  onClose: () => void;
  onSave: () => void;
  onTest: () => void;
  loading: boolean;
}

export default function ApiSettingModal({
  visible,
  tempIp,
  setTempIp,
  onClose,
  onSave,
  onTest,
  loading,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>Setting API Server</Text>

          <TextInput
            value={tempIp}
            onChangeText={setTempIp}
            placeholder="contoh: http://192.168.1.10:8000/api"
            autoCapitalize="none"
            style={styles.input}
          />

          <View style={styles.button}>
            <Button
              title={loading ? 'Testing...' : 'Tes Koneksi'}
              onPress={onTest}
              disabled={loading}
              color="orange"
            />
          </View>

          <View style={styles.actions}>
            <Button title="Batal" onPress={onClose} color="gray" />
            <Button title="Simpan" onPress={onSave} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  button: {
    marginTop: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
});
