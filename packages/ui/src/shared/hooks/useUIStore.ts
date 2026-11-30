import { useContext } from 'react';

import { UIStoreContext } from '../types/ui-store-context';



export const useUIStore = () => {
  const ctx = useContext(UIStoreContext);

  return ctx;
};