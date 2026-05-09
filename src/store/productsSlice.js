import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchCatalogData, fetchProductDetails } from '../api/shopApi';
import { products as mockProducts } from '../data/mockData';

const mockCategories = [...new Set(mockProducts.map((product) => product.category))].map((name) => ({
  id: name,
  name,
}));

function normalizeProduct(product, categoriesById = {}) {
  const price = Number(product.price);
  const categoryName = categoriesById[product.categoryId] || product.category || 'Без категории';

  return {
    ...product,
    category: categoryName,
    fullTitle: product.fullTitle || product.name || product.title,
    price: Number.isFinite(price) ? price : 0,
    title: product.title || product.name,
  };
}

export const loadCatalog = createAsyncThunk('products/loadCatalog', async (_, { rejectWithValue }) => {
  try {
    const { categories, products } = await fetchCatalogData();
    const categoriesById = Object.fromEntries(categories.map((category) => [category.id, category.name]));

    return {
      categories,
      fallback: false,
      products: products.map((product) => normalizeProduct(product, categoriesById)),
    };
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const loadProductDetails = createAsyncThunk('products/loadProductDetails', async (productId, { rejectWithValue }) => {
  try {
    return normalizeProduct(await fetchProductDetails(productId));
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const initialState = {
  categories: mockCategories,
  detailsById: {},
  error: null,
  fallback: true,
  items: mockProducts,
  status: 'idle',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadCatalog.pending, (state) => {
        state.error = null;
        state.status = 'loading';
      })
      .addCase(loadCatalog.fulfilled, (state, action) => {
        state.categories = action.payload.categories;
        state.fallback = action.payload.fallback;
        state.items = action.payload.products;
        state.status = 'succeeded';
      })
      .addCase(loadCatalog.rejected, (state, action) => {
        state.error = action.payload || 'Не удалось загрузить каталог';
        state.fallback = true;
        state.status = 'failed';
      })
      .addCase(loadProductDetails.fulfilled, (state, action) => {
        state.detailsById[action.payload.id] = action.payload;
        state.items = state.items.map((product) => (product.id === action.payload.id ? { ...product, ...action.payload } : product));
      });
  },
});

export const productsReducer = productsSlice.reducer;
