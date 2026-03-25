'use client';
import { create } from 'zustand';

type LeadStore = {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

export const useLeadStore = create<LeadStore>((set) => ({
  isOpen: false,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false }),
}));