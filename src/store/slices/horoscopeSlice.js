/**
 * horoscopeSlice.js
 *
 * What it does:
 * - Manages horoscope state: selected sign, loading, data, error.
 * - Provides an async thunk `loadHoroscope` that fetches the horoscope (via services/api).
 *
 * Thunks:
 * - loadHoroscope({ sign }) -> calls services/api.fetchHoroscope and stores result
 *
 * Reducers:
 * - setSign(sign) -> updates selected zodiac sign
 *
 * Hooks:
 * - Not hooks but used by components via useDispatch/useSelector
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchHoroscope } from '../../services/api';

export const loadHoroscope = createAsyncThunk(
  'horoscope/load',
  async ({ sign }, thunkAPI) => {
    const data = await fetchHoroscope(sign);
    return { sign, data };
  }
);

const horoscopeSlice = createSlice({
  name: 'horoscope',
  initialState: {
    sign: 'aries',
    loading: false,
    data: null,
    error: null,
  },
  reducers: {
    setSign(state, action) {
      state.sign = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadHoroscope.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadHoroscope.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
      })
      .addCase(loadHoroscope.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSign } = horoscopeSlice.actions;
export default horoscopeSlice.reducer;
