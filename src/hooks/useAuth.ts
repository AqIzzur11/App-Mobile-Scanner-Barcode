import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useState } from 'react';
import { Alert } from 'react-native';

export function useAuth(apiUrl: string) {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (user_name: string, password: string) => {
    if (!apiUrl) {
      Alert.alert('Konfigurasi Error', 'API belum dikonfigurasi');
      return;
    }

    setLoading(true);
    try {
      const akses = 'access-non-pajak';

      const res = await axios.post(`${apiUrl}/login`, {
        user_name,
        password,
        akses,
      });

      const { access_token, user } = res.data;

      setUser(user);
      setToken(access_token);

      await SecureStore.setItemAsync('userToken', access_token);
    } catch (e: any) {
      Alert.alert(
        'Login Gagal',
        `${e.response?.data?.message ?? 'Terjadi kesalahan tak terduga'}\n\nSilakan coba lagi.`
      );
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    // Memunculkan dialog konfirmasi bawaan sistem (Native Alert)
    Alert.alert(
      'Konfirmasi Keluar',
      'Apakah Anda yakin ingin keluar dari aplikasi?',
      [
        {
          text: 'Batal',
          style: 'cancel', // Tombol batal standar
        },
        {
          text: 'Ya, Keluar',
          style: 'destructive', // Di iOS, teks ini akan berwarna merah untuk menandakan aksi kritis
          onPress: async () => {
            // EKSEKUSI LOGOUT JIKA USER MENEKAN "YA"
            setLoading(true);
            try {
              await axios.post(
                `${apiUrl}/logout`, 
                {
                  akses: 'access-non-pajak',
                },
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              );
            } catch (e: any) {
              console.log('Error saat logout API:', e.response?.data?.message || e.message);
            } finally {
              setUser(null);
              setToken(null);
              await SecureStore.deleteItemAsync('userToken');
              setLoading(false);
            }
          },
        },
      ],
      { cancelable: true } // Mengizinkan user Android menutup alert dengan menekan area luar dialog
    );
  };

  // const logout = async () => {
  //   setUser(null);
  //   setToken(null);
  //   await SecureStore.deleteItemAsync('TOKEN');
  // };

  const searchProduk = async (keyword: string) => {
    return axios.get(`${apiUrl}/display/produk`, {
      params: { q: keyword },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };

  return {
    user,
    token,
    loading,
    login,
    logout,
    searchProduk,
  };
}
