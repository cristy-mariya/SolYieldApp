import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LocationState {
  latitude: number | null;
  longitude: number | null;
  checkedIn: boolean;
  loading: boolean;
  error: string | null;
  message: string | null;
}

const initialState: LocationState = {
  latitude: null,
  longitude: null,
  checkedIn: false,
  loading: false,
  error: null,
  message: null,
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setLocation(state, action: PayloadAction<{ latitude: number; longitude: number }>) {
      state.latitude = action.payload.latitude;
      state.longitude = action.payload.longitude;
    },
    setCheckedIn(state, action: PayloadAction<boolean>) {
      state.checkedIn = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    setMessage(state, action: PayloadAction<string | null>) {
      state.message = action.payload;
    },
  },
});

export const { setLocation, setCheckedIn, setLoading, setError, setMessage } =
  locationSlice.actions;
export default locationSlice.reducer;