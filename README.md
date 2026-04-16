# DevFeed – Developer News & Repo Explorer

DevFeed is a React Native mobile application designed for developers to stay up-to-date with the latest tech news and discover trending repositories on GitHub.

## Features

- **Home Feed**: Browse developer-focused news and the top trending repositories created in the last 30 days.
- **Search**: Search for specific articles or repositories across both APIs.
- **Infinite Scrolling**: Automatically loads more data as you scroll down the feed.
- **Favorites (Offline Storage)**: Save your favorite articles or repositories. These are persisted locally and available even after app restart.
- **Lifecycle Management**: Automatically flushes state directly to storage whenever the app transitions into the background.

## Tech Stack
- **Framework**: React Native CLI (TypeScript)
- **Navigation**: React Navigation (`@react-navigation/native`, stack, and bottom-tabs)
- **State Management**: Redux Toolkit & React Redux
- **Persistence**: Redux Persist + AsyncStorage
- **API Requests**: Native `fetch` API

## Architecture Decisions

- **Why Redux?**: Although Redux might feel heavy for a simple API consumer app, the assignment requirements specifically asked to demonstrate its usage. It is used here effectively with `redux-persist` to seamlessly manage offline favorites and maintain local query states separate from UI components.
- **Why Debounce?**: To prevent overwhelming the search APIs (which often have rate limits like GitHub's 60 req/hr) and to provide a smoother UX without flickering loading states on every single keystroke.
- **FlatList Optimizations**: Included `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, and `removeClippedSubviews` to keep memory consumption low while users infinite-scroll through massive lists of repositories or news items.
- **App Lifecycle Handling**: Implementing a custom `useAppState` hook allows the app to forcefully call `persistor.flush()` precisely when transitioning to a background state, guaranteeing that the user's latest "Saved Favorites" aren't lost if the OS abruptly kills the application.

## System Requirements

Before you begin, ensure you have the following installed on your machine:
- **Node.js**: `v22.11.0` (or compatible LTS version).
- **Java Development Kit (JDK)**: `JDK 17` (required to compile Android source code).
- **Android Studio / Android SDK**: For running the Android emulator and building the APK.
- **macOS & Xcode** *(iOS only)*: Required only if you intend to run or build the iOS version of this app.
- **CocoaPods** *(iOS only)*: Needed to tie native iOS dependencies.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run on Android**
   Ensure you have an Android Emulator running or an Android device connected via ADB.
   ```bash
   npx react-native run-android
   ```

3. **Run on iOS** (macOS only)
   ```bash
   cd ios
   target pod install
   cd ..
   npx react-native run-ios
   ```

> **Note**: For the News API to work, you may need a valid key from [newsapi.org](https://newsapi.org). Open `src/api/newsApi.ts` and replace or inject the `NEWS_API_KEY` constant as needed. The GitHub Repos search works without a key (subject to public rate limits).

## Potential Improvements
Given more time, here are features I would implement:
- **Offline Caching for Full Lists**: Use Redux Persist on the `news` and `repos` slices to cache the most recent first 15 items for offline viewing.
- **Dark Mode**: Integrate a `ThemeProvider` or rely on `useColorScheme` directly to dynamically swap colors securely.
- **Push Notifications**: Integrate Firebase Cloud Messaging (FCM) or similar to alert users of trending topics daily.
- **Secure Key Storage**: Use `react-native-keychain` instead of plain files/ENVs to store API tokens if user authentication was added.
