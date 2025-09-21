// src/Store/FavouriteStore.js
import { create } from 'zustand';

const useFavouriteStore = create((set) => ({
  favourites: [],

  addFavourite: (car) =>
    set((state) => {
      if (!state.favourites.find((item) => item.id === car.id)) {
        return { favourites: [...state.favourites, car] };
      }
      return state;
    }),

  removeFavourite: (carId) =>
    set((state) => ({
      favourites: state.favourites.filter((item) => item.id !== carId),
    })),
}));

export default useFavouriteStore;
