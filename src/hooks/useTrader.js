// src/hooks/useTrader.js

import { useTrader as useTraderContext } from '../context/TraderContext';

export const useTrader = () => {
  return useTraderContext();
};