import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchArticles = createAsyncThunk('articles/fetchArticles',async () => {
    const result = await axios.get('https://api.sampleapis.com/futurama/episodes')
    // console.log(result.data);
    return result.data
  }
)

const articleSlice = createSlice({
  name: 'articles',
  initialState: {
    articles: [],
    loading: false,
    error: null
  },

  reducers: {
    addArticle: (state, action) => {
      state.articles.unshift({...action.payload,id: Date.now()})
    },

    deleteArticle: (state, action) => {
      state.articles = state.articles.filter(article => article.id !== action.payload)
    },

    updateArticle: (state, action) => {
      const index = state.articles.findIndex(article => article.id === action.payload.id)

      if (index !== -1) {
        state.articles[index] = action.payload
      }
    }
  },

  extraReducers: builder => {
    builder
      .addCase(fetchArticles.pending, state => {
        state.loading = true
        state.error = null
      })

      .addCase(fetchArticles.fulfilled, (state, action) => {
        state.loading = false
        state.articles = action.payload
      })

      .addCase(fetchArticles.rejected, state => {
        state.loading = false
        state.error = 'Failed to fetch articles'
      })
  }
})

export const {addArticle,deleteArticle,updateArticle} = articleSlice.actions

export default articleSlice.reducer