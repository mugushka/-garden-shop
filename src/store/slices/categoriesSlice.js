import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { mockCategories } from '../../data/mockData'

// Имитация задержки API для реалистичности
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async () => {
    // Имитация задержки сети
    await delay(200)
    return mockCategories
  }
)

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false
        if (action.error.message === 'Network Error') {
          state.error = 'Не удалось подключиться к серверу. Убедитесь, что бэкенд запущен.'
        } else {
          state.error = action.error.message
        }
      })
  },
})

export default categoriesSlice.reducer

