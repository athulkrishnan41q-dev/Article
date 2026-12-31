import articleReducer from './Slice/articleSlice'
import { configureStore } from '@reduxjs/toolkit'

export const store = configureStore({
  reducer: {
    articles: articleReducer
  }
})