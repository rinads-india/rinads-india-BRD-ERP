import { create } from 'zustand';

type ContextState = {
  tenantId: string;
  companyId: string;
  branchId: string;
  setBranch: (branchId: string) => void;
};

export const useContextStore = create<ContextState>((set) => ({
  tenantId: 'brd-group',
  companyId: 'brd-motors',
  branchId: 'nexa-thrissur',
  setBranch: (branchId) => set({ branchId }),
}));
