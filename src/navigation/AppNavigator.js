/**
 * AppNavigator.js
 *
 * What it does:
 * - Sets up a native stack navigator with two screens: Home and Journal.
 *
 * Hooks:
 * - None
 *
 * Notes:
 * - You can add screen options and more screens here.
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen.js';
import JournalScreen from '../screens/JournalScreen.js';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Astro Journal' }} />
      <Stack.Screen name="Journal" component={JournalScreen} options={{ title: 'Journaal' }} />
    </Stack.Navigator>
  );
}
