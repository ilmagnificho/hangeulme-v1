import { create } from 'zustand';

export interface Phrase {
    korean: string;
    romanization: string;
    meaning: string;
}

export interface Song {
    id: string;
    title: string;
    titleKr: string;
    phrases: Phrase[];
}

export interface Artist {
    id: string;
    name: string;
    nameKr: string;
    songs: Song[];
}

export type WorkbookMode = 'name' | 'lyrics' | 'custom';
export type PricingTier = 'free' | 'starter' | 'kpop' | 'ultimate';

interface WorkbookState {
    // Mode selection
    mode: WorkbookMode | null;

    // Name mode
    inputName: string;

    // Lyrics mode
    selectedArtist: Artist | null;
    selectedSong: Song | null;
    selectedPhrases: Phrase[];

    // Custom mode
    customText: string;

    // Generated result
    koreanText: string;
    romanization: string;

    // Pricing
    tier: PricingTier;

    // Actions
    setMode: (mode: WorkbookMode) => void;
    setInputName: (name: string) => void;
    setKoreanResult: (korean: string, romanization: string) => void;
    setSelectedArtist: (artist: Artist | null) => void;
    setSelectedSong: (song: Song | null) => void;
    togglePhrase: (phrase: Phrase) => void;
    clearPhrases: () => void;
    setCustomText: (text: string) => void;
    setTier: (tier: PricingTier) => void;
    reset: () => void;
}

const initialState = {
    mode: null,
    inputName: '',
    selectedArtist: null,
    selectedSong: null,
    selectedPhrases: [],
    customText: '',
    koreanText: '',
    romanization: '',
    tier: 'free' as PricingTier,
};

export const useWorkbookStore = create<WorkbookState>((set) => ({
    ...initialState,

    setMode: (mode) => set({ mode }),

    setInputName: (name) => set({ inputName: name }),

    setKoreanResult: (korean, romanization) => set({
        koreanText: korean,
        romanization
    }),

    setSelectedArtist: (artist) => set({
        selectedArtist: artist,
        selectedSong: null,
        selectedPhrases: []
    }),

    setSelectedSong: (song) => set({
        selectedSong: song,
        selectedPhrases: []
    }),

    togglePhrase: (phrase) => set((state) => {
        const exists = state.selectedPhrases.some(p => p.korean === phrase.korean);
        if (exists) {
            return {
                selectedPhrases: state.selectedPhrases.filter(p => p.korean !== phrase.korean)
            };
        } else {
            // Limit to 3 phrases for free tier
            const maxPhrases = state.tier === 'free' ? 3 : 10;
            if (state.selectedPhrases.length >= maxPhrases) {
                return state;
            }
            return {
                selectedPhrases: [...state.selectedPhrases, phrase]
            };
        }
    }),

    clearPhrases: () => set({ selectedPhrases: [] }),

    setCustomText: (text) => set({ customText: text }),

    setTier: (tier) => set({ tier }),

    reset: () => set(initialState),
}));
