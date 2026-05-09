import { createSlice } from '@reduxjs/toolkit';
import { createOrder } from './ordersSlice';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find((item) => item.id === action.payload);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ id: action.payload, quantity: 1 });
      }
    },
    clearCart(state) {
      state.items = [];
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      state.items = state.items
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item))
        .filter((item) => item.quantity > 0);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(createOrder.fulfilled, (state) => {
      state.items = [];
    });
  },
});

export const { addToCart, clearCart, updateQuantity } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
