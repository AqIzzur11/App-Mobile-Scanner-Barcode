import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

const STORAGE_KEY = 'API_BASE_URL';
// const DEFAULT_API = 'http://192.168.100.10:8200/api';
const DEFAULT_API = 'https://server-adl.aplikasivps.com/api';

export function useApiConfig() {
  const [apiUrl, setApiUrl] = useState<string>(DEFAULT_API);
  const [tempIp, setTempIp] = useState<string>(DEFAULT_API);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await SecureStore.getItemAsync(STORAGE_KEY);
      if (saved) {
        setApiUrl(saved);
        setTempIp(saved);
      }
    })();
  }, []);

  const open = () => {
    setTempIp(apiUrl);
    setVisible(true);
  };

  const close = () => setVisible(false);

  const save = async () => {
    if (!tempIp) {
      Alert.alert(
        'API belum diisi',
        'Silakan masukkan alamat API server terlebih dahulu.',
        [{ text: 'OK' }]
      );
      return;
    }

    await SecureStore.setItemAsync(STORAGE_KEY, tempIp);
    setApiUrl(tempIp);

    Alert.alert(
      'Berhasil 🎉',
      'Alamat API server berhasil disimpan.',
      [{ text: 'OK', onPress: close }]
    );
  };

  const testConnection = async () => {
    if (!tempIp) {
      Alert.alert(
        'API belum diisi',
        'Masukkan alamat API server sebelum melakukan tes koneksi.',
        [{ text: 'OK' }]
      );
      return;
    }

    setLoading(true);
    try {
      await axios.get(`${tempIp}/test`, { timeout: 3000 });
      Alert.alert(
        'Koneksi Berhasil ✅',
        'Aplikasi berhasil terhubung ke server.',
        [{ text: 'Ok 👍' }]
      );
    } catch {
      Alert.alert(
        'Koneksi Gagal ❌',
        'Tidak dapat terhubung ke server.\n\nPastikan:\n• IP server benar\n• Server sudah aktif\n• Jaringan sudah sama',
        [{ text: 'Coba Lagi' }]
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    apiUrl,
    tempIp,
    setTempIp,
    visible,
    loading,
    open,
    close,
    save,
    testConnection,
  };
}
