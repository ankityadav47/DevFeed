import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet, ListRenderItem } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import ListItem from '../components/ListItem';
import EmptyState from '../components/EmptyState';
import { Article } from '../api/newsApi';
import { Repo } from '../api/githubApi';

type FeedItem = Article | Repo;

export const FavoritesScreen: React.FC<any> = ({ navigation }) => {
  const favorites = useSelector((state: RootState) => state.favorites.items);

  const handlePress = useCallback((item: FeedItem) => {
    navigation.navigate('Detail', { item });
  }, [navigation]);

  const renderItem: ListRenderItem<FeedItem> = useCallback(({ item }) => {
    return <ListItem item={item} onPress={handlePress} />;
  }, [handlePress]);

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState message="No favorites saved yet. Browse and save items to view them here even when offline." />}
        contentContainerStyle={favorites.length === 0 ? styles.emptyContainer : styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  listContainer: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    paddingVertical: 8,
  },
});
