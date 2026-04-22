import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { PersonalData } from '../schemas/personal';
import type { AddressWorkData } from '../schemas/addressWork';
import type { LoanData } from '../schemas/loan';

export type WizardState = {
  personal: Partial<PersonalData>;
  addressWork: Partial<AddressWorkData>;
  loan: LoanData;
  setPersonal: (data: PersonalData) => void;
  setAddressWork: (data: AddressWorkData) => void;
  setLoan: (data: LoanData) => void;
  clearAll: () => void;
};

const defaultLoan: LoanData = { amount: 200, term: 10 };

export const useWizard = create<WizardState>()(
  persist(
    (set) => ({
      personal: {},
      addressWork: {},
      loan: defaultLoan,
      setPersonal: (data) => set({ personal: data }),
      setAddressWork: (data) => set({ addressWork: data }),
      setLoan: (data) => set({ loan: data }),
      clearAll: () => set({ personal: {}, addressWork: {}, loan: defaultLoan }),
    }),
    {
      name: 'loan-wizard',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);

export const selectPersonal = (state: WizardState) => state.personal;
export const selectAddressWork = (state: WizardState) => state.addressWork;
export const selectLoan = (state: WizardState) => state.loan;
export const selectSetPersonal = (state: WizardState) => state.setPersonal;
export const selectSetAddressWork = (state: WizardState) =>
  state.setAddressWork;
export const selectSetLoan = (state: WizardState) => state.setLoan;
export const selectClearAll = (state: WizardState) => state.clearAll;
