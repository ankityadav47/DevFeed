import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers } from '@reduxjs/toolkit';
import newsReducer from './slices/newsSlice';
import repoReducer from './slices/repoSlice';
import favoritesReducer from './slices/favoritesSlice';

// Only persist favorites — news/repos are re-fetched from API on start
const favoritesPersistConfig = {
  key: 'favorites',
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  news: newsReducer,
  repos: repoReducer,
  favorites: persistReducer(favoritesPersistConfig, favoritesReducer),
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
