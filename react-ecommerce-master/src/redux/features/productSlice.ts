import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../../models/Product"; // Importieren des Produktmodells
import { ProductSlice } from "../../models/ProductSlice"; // Importieren des Slice-Modells

// Initialer Zustand des Produkt-Slices
const initialState: ProductSlice = {
  allProducts: [], // Alle Produkte im Shop (anfänglich leer)
  categories: [], // Alle Produktkategorien (anfänglich leer)
  newProducts: [], // Liste der neuen Produkte (anfänglich leer)
  featuredProducts: [], // Liste der empfohlenen Produkte (anfänglich leer)
  wishlist: [], // Wunschliste der Benutzer (anfänglich leer)
};

// Erstellen des Produkt-Slices mit Redux Toolkit
export const productSlice = createSlice({
  name: "productSlice",
  initialState,
  reducers: {
    // Aktualisieren der Liste der neuen Produkte
    updateNewList: (state, action: PayloadAction<Product[]>) => {
      return { ...state, newProducts: action.payload };
    },
    // Aktualisieren der Liste der empfohlenen Produkte
    updateFeaturedList: (state, action: PayloadAction<Product[]>) => {
      return { ...state, featuredProducts: action.payload };
    },
    // Hinzufügen eines Produkts zur Wunschliste
    addToWishlist: (state, action: PayloadAction<Product>) => {
      const { wishlist } = state;
      // Überprüfen, ob das Produkt bereits in der Wunschliste vorhanden ist
      if (wishlist.findIndex((item) => item.id === action.payload.id) === -1) {
        // Wenn nicht, füge das Produkt zur Wunschliste hinzu
        const updatedList = [...state.wishlist, action.payload];
        return { ...state, wishlist: updatedList };
      }
    },
    // Hinzufügen von Kategorien zum Zustand
    addCategories: (state, action: PayloadAction<string[]>) => {
      return { ...state, categories: action.payload };
    },
    // Hinzufügen von Produkten zum Zustand
    addProducts: (state, action: PayloadAction<Product[]>) => {
      return { ...state, allProducts: action.payload };
    },
  },
});

// Exportieren der Aktionen und des Reduzierers aus dem Produkt-Slice
export const {
  updateNewList,
  updateFeaturedList,
  addToWishlist,
  addCategories,
  addProducts,
} = productSlice.actions;
export default productSlice.reducer;
