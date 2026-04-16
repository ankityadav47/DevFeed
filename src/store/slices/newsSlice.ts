import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchNews, searchNews, Article } from '../../api/newsApi';

interface NewsState {
  data: Article[];
  page: number;
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  query: string;
}

const initialState: NewsState = {
  data: [],
  page: 1,
  loading: false,
  loadingMore: false,
  error: null,
  hasMore: true,
  query: 'developer',
};

export const loadNews = createAsyncThunk(
  'news/load',
  async ({ query, page }: { query: string; page: number }, { rejectWithValue }) => {
    try {
      const articles = await fetchNews(query, page);
      return { articles, page };
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to fetch news');
    }
  },
);

export const loadMoreNews = createAsyncThunk(
  'news/loadMore',
  async ({ query, page }: { query: string; page: number }, { rejectWithValue }) => {
    try {
      const articles = await fetchNews(query, page);
      return { articles, page };
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to load more news');
    }
  },
);

export const searchNewsArticles = createAsyncThunk(
  'news/search',
  async ({ query, page }: { query: string; page: number }, { rejectWithValue }) => {
    try {
      const articles = await searchNews(query, page);
      return { articles, page };
    } catch (e: any) {
      return rejectWithValue(e.message || 'Search failed');
    }
  },
);

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    resetNews: state => {
      state.data = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
  },
  extraReducers: builder => {
    // Initial load
    builder.addCase(loadNews.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loadNews.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload.articles;
      state.page = action.payload.page;
      state.hasMore = action.payload.articles.length === 15;
    });
    builder.addCase(loadNews.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Load more (infinite scroll)
    builder.addCase(loadMoreNews.pending, state => {
      state.loadingMore = true;
    });
    builder.addCase(loadMoreNews.fulfilled, (state, action) => {
      state.loadingMore = false;
      state.data = [...state.data, ...action.payload.articles];
      state.page = action.payload.page;
      state.hasMore = action.payload.articles.length === 15;
    });
    builder.addCase(loadMoreNews.rejected, (state, action) => {
      state.loadingMore = false;
      state.error = action.payload as string;
    });
  },
});

export const { resetNews, setQuery } = newsSlice.actions;
export default newsSlice.reducer;
