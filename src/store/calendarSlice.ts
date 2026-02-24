import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Visit } from '../types';

interface CalendarState {
  visits: Visit[];
  loading: boolean;
  error: string | null;
}

const initialState: CalendarState = {
  visits: [],
  loading: false,
  error: null,
};

const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    setVisits(state, action: PayloadAction<Visit[]>) {
      state.visits = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setVisits, setLoading, setError } = calendarSlice.actions;
export default calendarSlice.reducer;