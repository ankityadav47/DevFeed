import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { addFavorite, removeFavorite } from '../store/slices/favoritesSlice';
import { Article } from '../api/newsApi';
import { Repo } from '../api/githubApi';

export const DetailScreen: React.FC<any> = ({ route, navigation }) => {
  const { item } = route.params as { item: Article | Repo };
  const [imageError, setImageError] = useState(false);
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);

  const isFavorite = useMemo(() => {
    return favorites.some(fav => fav.id === item.id);
  }, [favorites, item.id]);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(item.id));
    } else {
      dispatch(addFavorite(item));
    }
  };

  const openLink = () => {
    const url = item.type === 'article' ? (item as Article).url : (item as Repo).html_url;
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
  };

  const isArticle = item.type === 'article';
  const title = isArticle ? (item as Article).title : (item as Repo).name;
  const description = isArticle ? (item as Article).description : (item as Repo).description;
  const authorOrSource = isArticle ? (item as Article).source.name : (item as Repo).owner.login;
  const date = isArticle ? (item as Article).publishedAt : (item as Repo).updated_at;
  const originalImageUrl = isArticle ? (item as Article).urlToImage : (item as Repo).owner.avatar_url;
  const finalImageUrl = (!originalImageUrl || imageError) 
    ? 'https://placehold.co/400x200/e1e4e8/586069.png?text=DevFeed' 
    : originalImageUrl;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Image 
        source={{ uri: finalImageUrl }} 
        style={styles.image} 
        resizeMode="cover" 
        onError={() => setImageError(true)} 
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>
          By {authorOrSource} • {new Date(date).toLocaleDateString()}
        </Text>
        
        {description && (
          <Text style={styles.description}>{description}</Text>
        )}
        
        {isArticle && (item as Article).content && (
          <Text style={styles.content}>{(item as Article).content}</Text>
        )}
        
        {!isArticle && (item as Repo).topics.length > 0 && (
          <View style={styles.topicsContainer}>
            {(item as Repo).topics.map(topic => (
              <View key={topic} style={styles.topicBadge}>
                <Text style={styles.topicText}>{topic}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.actions}>
          <TouchableOpacity style={styles.button} onPress={openLink}>
            <Text style={styles.buttonText}>{isArticle ? 'Read Full Article' : 'View on GitHub'}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.button, isFavorite ? styles.buttonRemove : styles.buttonAdd]} 
            onPress={handleToggleFavorite}
          >
            <Text style={styles.buttonText}>{isFavorite ? 'Remove from Favorites' : 'Save to Favorites'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingBottom: 40,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#e1e4e8',
  },
  textContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#24292e',
    marginBottom: 8,
  },
  meta: {
    fontSize: 14,
    color: '#6a737d',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#24292e',
    lineHeight: 24,
    marginBottom: 16,
  },
  content: {
    fontSize: 16,
    color: '#24292e',
    lineHeight: 24,
    marginBottom: 16,
  },
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  topicBadge: {
    backgroundColor: '#f1f8ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#c8e1ff',
  },
  topicText: {
    fontSize: 12,
    color: '#0366d6',
  },
  actions: {
    marginTop: 24,
    gap: 12,
  },
  button: {
    backgroundColor: '#0366d6',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonAdd: {
    backgroundColor: '#2ea44f',
  },
  buttonRemove: {
    backgroundColor: '#cb2431',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
