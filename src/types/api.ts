import { Barang } from './produk';

export interface ApiResponse {
  data: Barang[];
  meta: {
    total: number;
    current_page: number;
    last_page: number;
  };
}
