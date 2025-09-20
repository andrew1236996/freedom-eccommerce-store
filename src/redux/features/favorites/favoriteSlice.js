import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
  name: "favorites",
  initialState: [],
  reducers: {
    addToFavourites: (state, action) => {
      if (!state.some(product => product.id === action.payload.id)) {
        state.push(action.payload);
      }
    },
    removeFromFavorites: (state, action) => {
      return state.filter(product => product._id !== action.payload.id);
    },
    setFavorites: (state, action) => {
      return action.payload;
    }
  }
})

export const { addToFavourites, removeFromFavorites, setFavorites } = favoriteSlice.actions;
export const selectFavoriteProduct = (state) => state.favorites;

export default favoriteSlice.reducer