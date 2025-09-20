// Add product to localStorage
export const addFavoriteToLocalStorage = (product) => {
  const favorites = getFavoritesFromLocalStorage();
  if (!favorites.some(p => p._id === product._id)) {
    favorites.push(product);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
};

// Remove product from localStorage
export const removeFavoriteFromLocalStorage = (productId) => {
  const favorites = getFavoritesFromLocalStorage();
  const updatedFavorites = favorites.filter(p => p._id !== productId);
  localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
};

// Retrieve favorites from localStorage
export const getFavoritesFromLocalStorage = () => {
  const favoritesJson = localStorage.getItem("favorites");
  return favoritesJson ? JSON.parse(favoritesJson) : [];
};
