import { configureStore } from '@reduxjs/toolkit';
import { cartReducer } from './cartSlice';
import { ordersReducer } from './ordersSlice';
import { productsReducer } from './productsSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    orders: ordersReducer,
    products: productsReducer,
  },
});
