import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { mockProducts } from '../../data/mockData'

// Имитация задержки API для реалистичности
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (categoryId = null) => {
    // Имитация задержки сети
    await delay(300)
    
    if (categoryId) {
      return mockProducts.filter((product) => product.categoryId === Number(categoryId))
    }
    return mockProducts
  }
)

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (productId) => {
    // Имитация задержки сети
    await delay(200)
    
    const product = mockProducts.find((p) => p.id === Number(productId))
    if (!product) {
      throw new Error('Товар не найден')
    }
    return product
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    currentProduct: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        if (action.error.message === 'Network Error') {
          state.error = 'Не удалось подключиться к серверу. Убедитесь, что бэкенд запущен.'
        } else {
          state.error = action.error.message
        }
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false
        state.currentProduct = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false
        if (action.error.message === 'Network Error') {
          state.error = 'Не удалось подключиться к серверу. Убедитесь, что бэкенд запущен.'
        } else {
          state.error = action.error.message
        }
      })
  },
})

export const { clearCurrentProduct } = productsSlice.actions
export default productsSlice.reducer

