import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

const SkeletonCard: React.FC = () => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [opacity]);

  return (
    <View style={styles.card}>
      <Animated.View style={[styles.image, { opacity }]} />
      <View style={styles.content}>
        <Animated.View style={[styles.title, { opacity }]} />
        <Animated.View style={[styles.description1, { opacity }]} />
        <Animated.View style={[styles.description2, { opacity }]} />
        <Animated.View style={[styles.footer, { opacity }]} />
      </View>
    </View>
  );
};

const SkeletonLoader: React.FC<{ count?: number }> = ({ count = 5 }) => {
  return (
    <View>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </View>
  );
};

export default SkeletonLoader;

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
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-around',
  },
  title: {
    height: 18,
    backgroundColor: '#e1e4e8',
    borderRadius: 4,
    width: '80%',
  },
  description1: {
    height: 14,
    backgroundColor: '#f6f8fa',
    borderRadius: 4,
    width: '100%',
  },
  description2: {
    height: 14,
    backgroundColor: '#f6f8fa',
    borderRadius: 4,
    width: '60%',
  },
  footer: {
    height: 14,
    backgroundColor: '#e1e4e8',
    borderRadius: 4,
    width: '30%',
    marginTop: 8,
  },
});
