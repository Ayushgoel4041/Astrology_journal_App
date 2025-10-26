/**
 * journalSlice.js
 *
 * Supports multiple entries per date.
 * entries = { "2025-10-26": [{ id, text, createdAt }, ...] }
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  saveJournalToStorage,
  loadAllJournalsFromStorage,
  deleteJournalEntry
} from '../../services/storage';

export const loadJournals = createAsyncThunk('journal/loadAll', async () => {
  const all = await loadAllJournalsFromStorage();
  return all || {};
});

export const saveJournal = createAsyncThunk(
  'journal/save',
  async ({ date, text }) => {
    const createdAt = new Date().toISOString();
    const id = `${date}-${createdAt}`;
    const entry = { id, text, createdAt };

    // persist in AsyncStorage
    await saveJournalToStorage(date, entry);

    return { date, entry };
  }
);

export const deleteJournal = createAsyncThunk(
  'journal/delete',
  async ({ date, id }) => {
    await deleteJournalEntry(date, id);
    return { date, id };
  }
);

const journalSlice = createSlice({
  name: 'journal',
  initialState: {
    entries: {}, // { date: [{id, text, createdAt}, ...] }
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadJournals.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadJournals.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload || {};
      })
      .addCase(loadJournals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Failed to load';
      })
      .addCase(saveJournal.fulfilled, (state, action) => {
        const { date, entry } = action.payload;
        if (!state.entries[date]) {
          state.entries[date] = [];
        }
        state.entries[date].unshift(entry); // newest first
      })
      .addCase(deleteJournal.fulfilled, (state, action) => {
        const { date, id } = action.payload;
        if (!state.entries[date]) return;
        state.entries[date] = state.entries[date].filter((e) => e.id !== id);
        if (state.entries[date].length === 0) delete state.entries[date];
      });
  },
});

export default journalSlice.reducer;
