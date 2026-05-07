import { create } from 'zustand';
import { CheckinDraft, PalateDNA } from '@/types/domain';

type AppState = {
  palateDna: PalateDNA;
  checkinDraft: CheckinDraft;
  setPalateDna: (dna: PalateDNA) => void;
  updateCheckinDraft: (partial: Partial<CheckinDraft>) => void;
  resetCheckinDraft: () => void;
};

const defaultPalate: PalateDNA = { sweet: 5, bitter: 5, sour: 5, strong: 5, herbal: 5 };

export const useAppStore = create<AppState>((set) => ({
  palateDna: defaultPalate,
  checkinDraft: { flavorTags: [] },
  setPalateDna: (palateDna) => set({ palateDna }),
  updateCheckinDraft: (partial) =>
    set((state) => ({ checkinDraft: { ...state.checkinDraft, ...partial } })),
  resetCheckinDraft: () => set({ checkinDraft: { flavorTags: [] } }),
}));
