import React from 'react';
import { StatusBar, useColorScheme, View } from 'react-native'; // 1. Tambahkan import ini
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import ApiSettingModal from '../components/ApiSettingModal';
import Header from '../components/Header';
import LoginForm from '../components/LoginForm';
import MainMenu from '../components/MainMenu';
import { useApiConfig } from '../hooks/useApiConfig';
import { useAuth } from '../hooks/useAuth';
import { useProductSearch } from '../hooks/useProductSearch';
import { styles } from '../styles/styles';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  
  // 2. Deteksi tema aktif di HP user (dark atau light)
  const colorScheme = useColorScheme(); 
  
  const api = useApiConfig();
  const { user, token, login, logout, loading } = useAuth(api.apiUrl);
  const searchProduk = useProductSearch(api.apiUrl, token, logout);

  return (
    <SafeAreaView style={styles.safe}>
      {/* 3. Tambahkan StatusBar di sini */}
      <StatusBar 
        barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} 
        backgroundColor="transparent" // Opsional: untuk Android agar menyatu dengan background
        translucent={true} // Opsional: untuk Android
      />

      <View style={!token || !user ? [
          styles.headerFloating, 
          { top: insets.top } 
        ] : null}>
        <Header onOpenSetting={api.open} user={user} />
      </View>
      
      <View style={styles.container}>
        {!token || !user ? (
          <LoginForm onLogin={login} loading={loading} />
        ) : (
          <MainMenu user={user} logout={logout} searchProduk={searchProduk} apiUrl={api.apiUrl} token={token} />
        )}
      </View>

      <ApiSettingModal
        visible={api.visible}
        tempIp={api.tempIp}
        setTempIp={api.setTempIp}
        onClose={api.close}
        onSave={api.save}
        onTest={api.testConnection}
        loading={api.loading}
      />
    </SafeAreaView>
  );
}