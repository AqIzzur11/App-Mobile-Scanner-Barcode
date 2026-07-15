import { CameraView, useCameraPermissions } from 'expo-camera'; // <-- Tambahkan useCameraPermissions
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  onClose: () => void;
  onScanSuccess: (kode_barang: string) => void; 
}

export default function CameraScanner({ onClose, onScanSuccess }: Props) {
  const [isScanned, setIsScanned] = useState(false);
  
  // Hook untuk mengecek dan meminta izin kamera
  const [permission, requestPermission] = useCameraPermissions();

  // Otomatis minta izin saat komponen pertama kali dibuka
  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission]);

  const handleBarcodeScanned = (result: { data: string }) => {
    if (isScanned) return;
    
    setIsScanned(true);
    
    if (result.data) {
      onScanSuccess(result.data);
    }
  };

  // 1. Kondisi saat status izin masih dimuat (loading)
  if (!permission) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#0b5d3b" />
        <Text style={{ color: '#fff', marginTop: 10 }}>Memuat kamera...</Text>
      </View>
    );
  }

  // 2. Kondisi jika user menolak izin kamera
  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.center, { padding: 20 }]}>
        <Text style={styles.errorText}>Aplikasi membutuhkan izin akses kamera untuk memindai barcode.</Text>
        
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Berikan Izin Kamera</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onClose} style={[styles.closeButton, { position: 'relative', bottom: 0, marginTop: 20 }]}>
          <Text style={styles.closeButtonText}>Batal</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 3. Kondisi jika izin sudah diberikan (Tampilan Utama Kamera)
  return (
    <View style={styles.container}>
      <CameraView 
        style={StyleSheet.absoluteFillObject} 
        onBarcodeScanned={handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "ean13", "ean8", "code128"],
        }}
      />

      {/* OVERLAY FRAME */}
      <View style={styles.overlay}>
        <View style={styles.unfocusedContainer}></View>
        <View style={styles.focusedContainer}>
          <View style={styles.focusedMarker} />
        </View>
        <View style={styles.unfocusedContainer}></View>
      </View>

      <TouchableOpacity
        onPress={onClose}
        style={styles.closeButton}
      >
        <Text style={styles.closeButtonText}>Batal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
  },
  permissionButton: {
    backgroundColor: '#0b5d3b',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  permissionButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  focusedContainer: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: 'transparent',
    borderRadius: 10,
  },
  unfocusedContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  focusedMarker: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#0b5d3b', 
    borderRadius: 8,
  },
  closeButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: 'red',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    elevation: 5,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});