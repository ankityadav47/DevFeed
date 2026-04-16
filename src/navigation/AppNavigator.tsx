import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import { HomeScreen } from '../screens/HomeScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { DetailScreen } from '../screens/DetailScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { Article } from '../api/newsApi';
import { Repo } from '../api/githubApi';

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { item: Article | Repo };
};

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator<RootStackParamList>();

import { Text } from 'react-native';

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#0366d6',
        tabBarInactiveTintColor: '#586069',
        headerStyle: {
          backgroundColor: '#24292e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarIcon: ({ color, size }) => {
          let icon = '';
          if (route.name === 'Feed') icon = '📰';
          else if (route.name === 'Search') icon = '🔍';
          else if (route.name === 'Favorites') icon = '🔖';
          return <Text style={{ fontSize: size - 4, color }}>{icon}</Text>;
        },
      })}
    >
      <Tab.Screen 
        name="Feed" 
        component={HomeScreen} 
        options={{ title: 'DevFeed', tabBarLabel: 'Home' }}
      />
      <Tab.Screen 
        name="Search" 
        component={SearchScreen} 
        options={{ title: 'Search' }} 
      />
      <Tab.Screen 
        name="Favorites" 
        component={FavoritesScreen} 
        options={{ title: 'Saved Items', tabBarLabel: 'Saved' }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#24292e',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="MainTabs" 
          component={TabNavigator} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Detail" 
          component={DetailScreen} 
          options={{ title: 'Details', headerBackTitle: 'Back' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
