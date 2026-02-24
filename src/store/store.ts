import { configureStore } from '@reduxjs/toolkit';
import calendarReducer from './calendarSlice';
import locationReducer from './locationSlice';

export const store = configureStore({
  reducer: {
    calendar: calendarReducer,
    location: locationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;