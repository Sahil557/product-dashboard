import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/productTypes";

interface AppState {
  cardLayout: boolean;
  createProduct: boolean;
  selectedProduct: Product | null;
  searchQuery: string;
}

const initialState: AppState = {
  cardLayout: false,
  createProduct: false,
  selectedProduct: null,
  searchQuery: "",
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    toggleCardLayout: (state) => {
      state.cardLayout = !state.cardLayout;
    },

    toggleCreateProduct: (state) => {
      state.createProduct = !state.createProduct;
    },

    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },

    setSelectedProduct: (
      state,
      action: PayloadAction<Product | null>
    ) => {
      state.selectedProduct = action.payload;
    },
  },
});

export const {
  toggleCardLayout,
  toggleCreateProduct,
  setSelectedProduct,
  setSearchQuery,
} = appSlice.actions;

export default appSlice.reducer;