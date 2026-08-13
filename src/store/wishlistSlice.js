import { createSlice } from "@reduxjs/toolkit";

const WISHLIST_STORAGE_KEY = "shopzone-wishlist";

const loadWishlistFromStorage = () => {
  try {
    const savedWishlist = localStorage.getItem(
      WISHLIST_STORAGE_KEY
    );

    return savedWishlist
      ? JSON.parse(savedWishlist)
      : [];
  } catch (error) {
    console.error(
      "Failed to load wishlist:",
      error
    );

    return [];
  }
};

const saveWishlistToStorage = (items) => {
  try {
    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(items)
    );
  } catch (error) {
    console.error(
      "Failed to save wishlist:",
      error
    );
  }
};

const initialState = {
  items: loadWishlistFromStorage(),
};

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState,

  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;

      const exists = state.items.some(
        (item) => item.id === product.id
      );

      if (!exists) {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
        });
      }

      saveWishlistToStorage(state.items);
    },

    removeFromWishlist: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      saveWishlistToStorage(state.items);
    },

    toggleWishlist: (state, action) => {
      const product = action.payload;

      const existingIndex = state.items.findIndex(
        (item) => item.id === product.id
      );

      if (existingIndex !== -1) {
        state.items.splice(existingIndex, 1);
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          rating: product.rating,
        });
      }

      saveWishlistToStorage(state.items);
    },

    clearWishlist: (state) => {
      state.items = [];

      try {
        localStorage.removeItem(
          WISHLIST_STORAGE_KEY
        );
      } catch (error) {
        console.error(
          "Failed to clear wishlist:",
          error
        );
      }
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;