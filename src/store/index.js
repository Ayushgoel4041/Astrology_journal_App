/**
 * store/index.js
 *
 * What it does:
 * - Configures Redux store with slices for horoscope and journal.
 *
 * Exports:
 * - default store
 *
 * Notes:
 * - Uses @reduxjs/toolkit configureStore
 */

import { configureStore } from '@reduxjs/toolkit';
import horoscopeReducer from './slices/horoscopeSlice.js';
import journalReducer from './slices/journalSlice.js';

const store = configureStore({
  reducer: {
    horoscope: horoscopeReducer,
    journal: journalReducer,
  },
});

export default store;
