import { create } from 'zustand';
import { Location, CombinedData, ViewMode, DataView } from '../types';

interface LocationStore {
  // 選択中の地点
  selectedLocation: Location | null;
  setSelectedLocation: (location: Location) => void;

  // データ
  data: CombinedData | null;
  setData: (data: CombinedData) => void;

  // ローディング状態
  loading: boolean;
  setLoading: (loading: boolean) => void;

  // エラー
  error: string | null;
  setError: (error: string | null) => void;

  // 表示モード
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // データビュー
  dataView: DataView;
  setDataView: (view: DataView) => void;

  // お気に入り地点
  favorites: Location[];
  addFavorite: (location: Location) => void;
  removeFavorite: (location: Location) => void;
}

export const useLocationStore = create<LocationStore>((set) => ({
  selectedLocation: null,
  setSelectedLocation: (location) => set({ selectedLocation: location }),

  data: null,
  setData: (data) => set({ data }),

  loading: false,
  setLoading: (loading) => set({ loading }),

  error: null,
  setError: (error) => set({ error }),

  viewMode: 'map',
  setViewMode: (mode) => set({ viewMode: mode }),

  dataView: 'tide',
  setDataView: (view) => set({ dataView: view }),

  favorites: [],
  addFavorite: (location) =>
    set((state) => ({ favorites: [...state.favorites, location] })),
  removeFavorite: (location) =>
    set((state) => ({
      favorites: state.favorites.filter(
        (fav) => fav.lat !== location.lat || fav.lon !== location.lon
      ),
    })),
}));
