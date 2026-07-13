import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  btn: { padding: 14, borderRadius: 10 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  menu_card: {
    flex: 1,
    margin: 10,
    width: '70%',
    height: 120,
    // textAlign: 'center',
    padding: 14,
  },
  btn_logout: {
    backgroundColor: '#ff0000ff',
    padding: 14,
    borderRadius: 10,
    textAlign: 'center',
    color: 'white',
    alignItems: 'center',
  },
    SearchContainer: {
    backgroundColor: '#ffffffff', // Latar hitam saat kamera loading
  },
  SearchRow: {
    flexDirection: 'row',
  },
  menu_cardContainer: {
    flex: 1,
    margin: 10,
    width: '70%',
    height: 50,
    padding: 5,
  },
  subtitle: { fontWeight: 'bold', fontSize: 16 },
    rataKanan: {
    flex: 1, // Agar mengisi ruang yang tersedia
    alignItems: 'flex-end', // Mendorong isi ke kanan
    // justifyContent: 'center', // Agar sejajar vertikal dengan teks di kiri
  },
    btnCancelSearch: {
    backgroundColor: 'red', 
    paddingLeft: 10, 
    paddingRight: 10, 
    paddingTop: 8, 
    paddingBottom: 8, 
    borderRadius: 10,
  },
  nameSearchContainer: {
    flexDirection: 'row', // Sejajar horizontal
    alignItems: 'center', // Tengah secara vertikal
    backgroundColor: '#ffffffff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginTop: 0,
    margin: 10,
    overflow: 'hidden', // Agar border-radius memotong isi di dalamnya
  },
  inputName: {
    flex: 1, // Mengambil sisa ruang yang tersedia
    height: 45,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
  },
  buttonAction: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 15,
    justifyContent: 'center',
    height: 45, // Menyesuaikan tinggi input
  },
  tableWrapper: {
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    overflow: 'hidden', // Biar sudut tabel tumpul
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f4f4f4',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerText: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
    color: '#333',
  },
  tableBody: {
    height: '82%', // Batasi tinggi agar tidak "balapan" dengan layar utama
    flex: 1,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  rowText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#666',
  },
  textLeft: {
    textAlign: 'left',
  },
  headerFloating: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10, // Pastikan di atas komponen lain
    backgroundColor: 'transparent', // Atau kasih warna dengan opacity
  },
  contentWithPadding: {
    paddingTop: 80, // Beri jarak agar form login tidak tertutup header
  },
  overlay: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    // Shadow untuk iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation untuk Android
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  btnFilterHeader: {
    backgroundColor: '#3b82f6', // Sesuaikan warna biru aplikasimu
    width: 35,
    height: 25,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)', // Efek gelap di belakang modal
    justifyContent: 'flex-end', // Mendorong konten ke bawah
  },
  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    minHeight: 300,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#555',
  },
  input_cari: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
    marginBottom: 16,
  },
  comboBoxPlaceholder: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: 24,
    backgroundColor: '#f9f9f9',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  btnReset: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#dc2626',
    borderRadius: 8,
    alignItems: 'center',
  },
  textReset: {
    color: '#dc2626',
    fontWeight: 'bold',
  },
  btnApply: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    alignItems: 'center',
  },
  textApply: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
