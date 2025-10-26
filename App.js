/**
 * App.js
 *
 * Root entry point for the app.
 *
 * What it does:
 * - Wraps the app with Redux Provider and NavigationContainer.
 * - Imports the AppNavigator (React Navigation stack).
 *
 * Notes:
 * - Uses Redux store exported from src/store/index.js
 * - No props - top-level app component
 */

import React from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import store from './src/store/index.js';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}
