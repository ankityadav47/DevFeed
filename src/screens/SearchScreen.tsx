import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, StyleSheet, ListRenderItem, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store';
import { searchNewsArticles } from '../store/slices/newsSlice';
import { searchRepositories } from '../store/slices/repoSlice';
import SearchBar from '../components/SearchBar';
import ListItem from '../components/ListItem';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { useDebounce } from '../hooks/useDebounce';
import { Article } from '../api/newsApi';
import { Repo } from '../api/githubApi';

type SearchType = 'news' | 'repos';
type FeedItem = Article | Repo;

export const SearchScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('news');
  const [results, setResults] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    const performSearch = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        setHasSearched(false);
        return;
      }

      setLoading(true);
      setHasSearched(true);
      try {
        if (searchType === 'news') {
          const res = await dispatch(searchNewsArticles({ query: debouncedQuery, page: 1 })).unwrap();
          setResults(res.articles);
        } else {
          const res = await dispatch(searchRepositories({ query: debouncedQuery, page: 1 })).unwrap();
          setResults(res.repos);
        }
      } catch (e) {
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [debouncedQuery, searchType, dispatch]);

  const handlePress = useCallback((item: FeedItem) => {
    navigation.navigate('Detail', { item });
  }, [navigation]);

  const renderItem: ListRenderItem<FeedItem> = useCallback(({ item }) => {
    return <ListItem item={item} onPress={handlePress} />;
  }, [handlePress]);

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder={`Search ${searchType === 'news' ? 'news' : 'repositories'}...`}
      />
      <View style={styles.toggleContainer}>
        <Text style={styles.toggleLabel}>Search in:</Text>
        <View style={styles.toggleButtons}>
          <Text
            style={[styles.toggleBtn, searchType === 'news' && styles.activeToggle]}
            onPress={() => setSearchType('news')}
          >
            News
          </Text>
          <Text
            style={[styles.toggleBtn, searchType === 'repos' && styles.activeToggle]}
            onPress={() => setSearchType('repos')}
          >
            Repositories
          </Text>
        </View>
      </View>

      {loading ? (
        <Loader />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          ListEmptyComponent={
            hasSearched && debouncedQuery ? (
              <EmptyState message="No results found." />
            ) : (
              <EmptyState message="Type above to start searching." />
            )
          }
          keyboardShouldPersistTaps="handled"
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e4e8',
  },
  toggleLabel: {
    fontSize: 14,
    color: '#586069',
  },
  toggleButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  toggleBtn: {
    fontSize: 14,
    color: '#586069',
    fontWeight: '500',
  },
  activeToggle: {
    color: '#0366d6',
    fontWeight: 'bold',
  },
});
