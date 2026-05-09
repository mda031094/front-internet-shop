export const selectProducts = (state) => state.products.items;
export const selectCategories = (state) => state.products.categories;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;

export const selectCartItems = (state) =>
  state.cart.items
    .map((item) => {
      const product = state.products.items.find((candidate) => candidate.id === item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state) =>
  selectCartItems(state).reduce((sum, item) => sum + item.price * item.quantity, 0);
