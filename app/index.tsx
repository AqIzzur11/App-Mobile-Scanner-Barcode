import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Alert, Text, View } from 'react-native';
import HomeScreen from '../src/screens';

// 1. Definisikan tipe data untuk Props dan State
interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorInfo: string | null;
}

// 2. Terapkan interface ke Class Component
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorInfo: null };
  }

  // Tambahkan tipe 'Error' pada parameter
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorInfo: error.message };
  }

  // Tambahkan tipe 'Error' dan 'ErrorInfo' pada parameter
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo: error.message });
    Alert.alert(
      'Oops, Terjadi Kesalahan',
      `Pesan: ${error.message}`,
      [{ text: 'Tutup' }]
    );
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'red' }}>Aplikasi Crash!</Text>
          <Text style={{ textAlign: 'center', marginTop: 10 }}>{this.state.errorInfo}</Text>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <HomeScreen />
    </ErrorBoundary>
  );
}