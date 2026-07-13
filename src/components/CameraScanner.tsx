import { CameraView } from 'expo-camera';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  onClose: () => void;
  // Kita buat wajib (tanpa tanda tanya) agar alur data di MainMenu konsisten
  onScanSuccess: (kode_barang: string) => void; 
}

export default function CameraScanner({ onClose, onScanSuccess }: Props) {
  const [isScanned, setIsScanned] = useState(false);

  const handleBarcodeScanned = (result: { data: string }) => {
    // Flag isScanned digunakan agar scanner tidak menembak API berkali-kali 
    // dalam satu kali bidik (throttling)
    if (isScanned) return;
    // console.log(result);
    
    setIsScanned(true);
    
    if (result.data) {
      onScanSuccess(result.data);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView 
        style={StyleSheet.absoluteFillObject} 
        onBarcodeScanned={handleBarcodeScanned}
        // Pastikan settings barcode aktif
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "ean13", "ean8", "code128"],
        }}
      />

      {/* OVERLAY FRAME (Opsional untuk membantu user membidik) */}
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
    borderColor: '#0b5d3b', // Warna hijau identitas aplikasi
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