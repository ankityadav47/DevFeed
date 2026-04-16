import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTrendingRepos, searchRepos, Repo } from '../../api/githubApi';

interface RepoState {
  data: Repo[];
  page: number;
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasMore: boolean;
}

const initialState: RepoState = {
  data: [],
  page: 1,
  loading: false,
  loadingMore: false,
  error: null,
  hasMore: true,
};

export const loadRepos = createAsyncThunk(
  'repos/load',
  async ({ page }: { page: number }, { rejectWithValue }) => {
    try {
      const repos = await fetchTrendingRepos(page);
      return { repos, page };
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to fetch repos');
    }
  },
);

export const loadMoreRepos = createAsyncThunk(
  'repos/loadMore',
  async ({ page }: { page: number }, { rejectWithValue }) => {
    try {
      const repos = await fetchTrendingRepos(page);
      return { repos, page };
    } catch (e: any) {
      return rejectWithValue(e.message || 'Failed to load more repos');
    }
  },
);

export const searchRepositories = createAsyncThunk(
  'repos/search',
  async ({ query, page }: { query: string; page: number }, { rejectWithValue }) => {
    try {
      const repos = await searchRepos(query, page);
      return { repos, page };
    } catch (e: any) {
      return rejectWithValue(e.message || 'Search failed');
    }
  },
);

const repoSlice = createSlice({
  name: 'repos',
  initialState,
  reducers: {
    resetRepos: state => {
      state.data = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder.addCase(loadRepos.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loadRepos.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload.repos;
      state.page = action.payload.page;
      state.hasMore = action.payload.repos.length === 15;
    });
    builder.addCase(loadRepos.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    builder.addCase(loadMoreRepos.pending, state => {
      state.loadingMore = true;
    });
    builder.addCase(loadMoreRepos.fulfilled, (state, action) => {
      state.loadingMore = false;
      state.data = [...state.data, ...action.payload.repos];
      state.page = action.payload.page;
      state.hasMore = action.payload.repos.length === 15;
    });
    builder.addCase(loadMoreRepos.rejected, (state, action) => {
      state.loadingMore = false;
      state.error = action.payload as string;
    });
  },
});

export const { resetRepos } = repoSlice.actions;
export default repoSlice.reducer;
