/**
 * services/storage.js
 *
 * What it does:
 * - Provides persistence utilities using AsyncStorage for journal entries.
 *
 * Exports:
 * - saveJournalToStorage(date, text)
 * - loadAllJournalsFromStorage()
 * -deleteJournalEntry()
 *
 * Notes:
 * - Data stored under a single key '@astro_journal_entries' as JSON object keyed by date.
 * - For heavy usage, migrating to SQLite is recommended.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const JOURNAL_KEY = '@astro_journal_entries';

export async function saveJournalToStorage(date, entry) {
  try {
    const raw = await AsyncStorage.getItem(JOURNAL_KEY);
    const parsed = raw ? JSON.parse(raw) : {};

    // ensure the date key holds an array
    if (!Array.isArray(parsed[date])) parsed[date] = [];

    // prepend newest entry
    parsed[date].unshift(entry);

    await AsyncStorage.setItem(JOURNAL_KEY, JSON.stringify(parsed));
  } catch (e) {
    console.error('Failed to save journal entry', e);
    throw e;
  }
}

export async function loadAllJournalsFromStorage() {
  try {
    const raw = await AsyncStorage.getItem(JOURNAL_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Failed to load journals', e);
    return {};
  }
}

export async function deleteJournalEntry(date, entryId) {
  try {
    const raw = await AsyncStorage.getItem(JOURNAL_KEY);
    const parsed = raw ? JSON.parse(raw) : {};

    if (!Array.isArray(parsed[date])) return;

    // remove entry with matching id
    parsed[date] = parsed[date].filter((e) => e.id !== entryId);

    // if no entries left for date, remove the date key
    if (parsed[date].length === 0) delete parsed[date];

    await AsyncStorage.setItem(JOURNAL_KEY, JSON.stringify(parsed));
  } catch (e) {
    console.error('Failed to delete journal entry', e);
    throw e;
  }
}
