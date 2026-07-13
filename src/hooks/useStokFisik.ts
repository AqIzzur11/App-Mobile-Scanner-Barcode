import { useState } from 'react';

export const useStokFisik = () => {
  const [stokList, setStokList] = useState<Array<{ satuan: string; qty: number }>>([]);

  const add = (satuan: string, qty: number) => {
    setStokList(prev => [...prev, { satuan, qty }]);
  };

  const remove = (index: number) => {
    setStokList(prev => prev.filter((_, i) => i !== index));
  };

  const edit = (index: number) => {
    const item = stokList[index];
    remove(index);
    return item;
  };

  return { stokList, add, remove, edit, setStokList };
};
