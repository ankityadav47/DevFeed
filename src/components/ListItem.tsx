import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Article } from '../api/newsApi';
import { Repo } from '../api/githubApi';

interface ListItemProps {
  item: Article | Repo;
  onPress: (item: Article | Repo) => void;
}

const ListItem: React.FC<ListItemProps> = ({ item, onPress }) => {
  const [imageError, setImageError] = React.useState(false);
  const isArticle = item.type === 'article';

  const title = isArticle ? (item as Article).title : (item as Repo).name;
  const description = isArticle ? (item as Article).description : (item as Repo).description;
  const source = isArticle ? (item as Article).source.name : (item as Repo).owner.login;
  const originalImageUrl = isArticle ? (item as Article).urlToImage : (item as Repo).owner.avatar_url;
  
  const finalImageUrl = (!originalImageUrl || imageError) 
    ? 'https://placehold.co/150x150/e1e4e8/586069.png?text=DevFeed' 
    : originalImageUrl;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(item)}
      activeOpacity={0.7}
    >
      <Image 
        source={{ uri: finalImageUrl }} 
        style={styles.image} 
        resizeMode="cover" 
        onError={() => setImageError(true)} 
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        {description && (
          <Text style={styles.description} numberOfLines={2}>
            {description}
          </Text>
        )}
        <View style={styles.footer}>
          <Text style={styles.source}>{source}</Text>
          {!isArticle && (
            <Text style={styles.stars}>★ {(item as Repo).stargazers_count}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(ListItem);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#e1e4e8',
  },
  placeholderImage: {
    backgroundColor: '#f6f8fa',
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#24292e',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#586069',
    marginBottom: 8,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  source: {
    fontSize: 12,
    color: '#6a737d',
    fontWeight: '500',
  },
  stars: {
    fontSize: 12,
    color: '#e3b341',
    fontWeight: '600',
  },
});
