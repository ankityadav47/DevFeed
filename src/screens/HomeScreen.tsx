import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text, RefreshControl, ListRenderItem } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { loadNews, loadMoreNews } from '../store/slices/newsSlice';
import { loadRepos, loadMoreRepos } from '../store/slices/repoSlice';
import ListItem from '../components/ListItem';
import SkeletonLoader from '../components/SkeletonLoader';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { Article } from '../api/newsApi';
import { Repo } from '../api/githubApi';

type Tab = 'news' | 'repos';
type FeedItem = Article | Repo;

export const HomeScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [activeTab, setActiveTab] = useState<Tab>('news');
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: newsData,
    loading: newsLoading,
    loadingMore: newsLoadingMore,
    hasMore: newsHasMore,
    page: newsPage,
    error: newsError,
  } = useSelector((state: RootState) => state.news);

  const {
    data: repoData,
    loading: repoLoading,
    loadingMore: repoLoadingMore,
    hasMore: repoHasMore,
    page: repoPage,
    error: repoError,
  } = useSelector((state: RootState) => state.repos);

  useEffect(() => {
    dispatch(loadNews({ query: 'developer', page: 1 }));
    dispatch(loadRepos({ page: 1 }));
  }, [dispatch]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    if (activeTab === 'news') {
      await dispatch(loadNews({ query: 'developer', page: 1 }));
    } else {
      await dispatch(loadRepos({ page: 1 }));
    }
    setRefreshing(false);
  }, [activeTab, dispatch]);

  const loadMore = useCallback(() => {
    if (activeTab === 'news') {
      if (!newsLoading && !newsLoadingMore && newsHasMore) {
        dispatch(loadMoreNews({ query: 'developer', page: newsPage + 1 }));
      }
    } else {
      if (!repoLoading && !repoLoadingMore && repoHasMore) {
        dispatch(loadMoreRepos({ page: repoPage + 1 }));
      }
    }
  }, [activeTab, newsLoading, newsLoadingMore, newsHasMore, newsPage, repoLoading, repoLoadingMore, repoHasMore, repoPage, dispatch]);

  const handlePress = useCallback((item: FeedItem) => {
    navigation.navigate('Detail', { item });
  }, [navigation]);

  const renderItem: ListRenderItem<FeedItem> = useCallback(({ item }) => {
    return <ListItem item={item} onPress={handlePress} />;
  }, [handlePress]);

  const keyExtractor = useCallback((item: FeedItem) => item.id, []);

  const currentData = activeTab === 'news' ? newsData : repoData;
  const currentLoading = activeTab === 'news' ? newsLoading : repoLoading;
  const currentLoadingMore = activeTab === 'news' ? newsLoadingMore : repoLoadingMore;
  const currentError = activeTab === 'news' ? newsError : repoError;

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'news' && styles.activeTab]}
          onPress={() => setActiveTab('news')}
        >
          <Text style={[styles.tabText, activeTab === 'news' && styles.activeTabText]}>Developer News</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'repos' && styles.activeTab]}
          onPress={() => setActiveTab('repos')}
        >
          <Text style={[styles.tabText, activeTab === 'repos' && styles.activeTabText]}>Trending Repos</Text>
        </TouchableOpacity>
      </View>

      {currentLoading && currentData.length === 0 ? (
        <SkeletonLoader count={6} />
      ) : currentError ? (
        <EmptyState message={`Error: ${currentError}`} />
      ) : (
        <FlatList
          data={currentData}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0366d6']} />
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          ListFooterComponent={currentLoadingMore ? <Loader /> : null}
          ListEmptyComponent={<EmptyState message="No items found." />}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e4e8',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#0366d6',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#586069',
  },
  activeTabText: {
    color: '#0366d6',
  },
});
