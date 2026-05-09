import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchOrderTracking, postOrder } from '../api/shopApi';

export const createOrder = createAsyncThunk('orders/createOrder', async ({ customer, items }, { rejectWithValue }) => {
  try {
    const payload = {
      cartToken: `frontend-${Date.now()}`,
      customerFullName: customer.name,
      customerPhone: customer.phone,
      deliveryAddress: customer.delivery === 'courier' ? customer.address : null,
      deliveryMethod: customer.delivery === 'courier' ? 'COURIER' : 'PICKUP',
      items: items.map((item) => ({
        price: item.price,
        productId: item.id,
        quantity: item.quantity,
      })),
    };
    const response = await postOrder(payload);
    return { ...response, customer, items };
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const trackOrder = createAsyncThunk('orders/trackOrder', async (orderNumber, { rejectWithValue }) => {
  try {
    return await fetchOrderTracking(orderNumber);
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    createError: null,
    createStatus: 'idle',
    lastOrder: null,
    tracking: null,
    trackingError: null,
    trackingStatus: 'idle',
  },
  reducers: {
    resetCreateStatus(state) {
      state.createError = null;
      state.createStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.createError = null;
        state.createStatus = 'loading';
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.createStatus = 'succeeded';
        state.lastOrder = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.createError = action.payload || 'Не удалось оформить заказ';
        state.createStatus = 'failed';
      })
      .addCase(trackOrder.pending, (state) => {
        state.trackingError = null;
        state.trackingStatus = 'loading';
      })
      .addCase(trackOrder.fulfilled, (state, action) => {
        state.tracking = action.payload;
        state.trackingStatus = 'succeeded';
      })
      .addCase(trackOrder.rejected, (state, action) => {
        state.trackingError = action.payload || 'Заказ не найден';
        state.trackingStatus = 'failed';
      });
  },
});

export const { resetCreateStatus } = ordersSlice.actions;
export const ordersReducer = ordersSlice.reducer;
