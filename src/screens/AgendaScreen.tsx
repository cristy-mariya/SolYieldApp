import React, { useEffect } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator
} from 'react-native';
import * as Calendar from 'expo-calendar';
import { useDispatch, useSelector } from 'react-redux';
import { setVisits, setLoading, setError } from '../store/calendarSlice';
import { RootState } from '../store/store';
import { Visit } from '../types';
import { schedule } from '../data/dummyData';

export default function AgendaScreen() {
  const dispatch = useDispatch();
  const { visits, loading, error } = useSelector(
    (state: RootState) => state.calendar
  );

  useEffect(() => {
    fetchCalendarEvents();
  }, []);

  const fetchCalendarEvents = async () => {
    dispatch(setLoading(true));
    try {
      const { status } = await Calendar.requestCalendarPermissionsAsync();
      if (status !== 'granted') {
        dispatch(setError('Calendar permission denied'));
        return;
      }

      const calendars = await Calendar.getCalendarsAsync(
        Calendar.EntityTypes.EVENT
      );

      const today = new Date();
      const nextWeek = new Date();
      nextWeek.setDate(today.getDate() + 7);

      const calendarIds = calendars.map(c => c.id);
      const events = await Calendar.getEventsAsync(
        calendarIds,
        today,
        nextWeek
      );

      const visits: Visit[] = events.map(event => ({
        id: event.id,
        title: event.title,
        startDate: new Date(event.startDate).toISOString(),
        endDate: new Date(event.endDate).toISOString(),
        location: event.location || undefined,
        notes: event.notes || undefined,
      }));

      const scheduledVisits: Visit[] = schedule.map(s => ({
  id: s.id,
  title: s.title,
  startDate: new Date(`${s.date}T${s.time === '09:00 AM' ? '09:00' : '14:00'}`).toISOString(),
  endDate: new Date(`${s.date}T${s.time === '09:00 AM' ? '10:00' : '15:00'}`).toISOString(),
  location: s.siteId,
  notes: 'Scheduled site visit',
}));

const allVisits = [...visits, ...scheduledVisits];
dispatch(setVisits(allVisits));
    } catch (err) {
      dispatch(setError('Failed to load calendar events'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const openCalendarApp = async (visit: Visit) => {
    Alert.alert(
      visit.title,
      `📍 ${visit.location || 'No location'}\n📝 ${visit.notes || 'No notes'}`,
      [{ text: 'OK' }]
    );
  };

  const formatTime = (date: string) =>
  new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const formatDate = (date: string) =>
  new Date(date).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#F59E0B" />
        <Text style={styles.loadingText}>Loading your visits...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={fetchCalendarEvents}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>☀️ My Visits</Text>
      <Text style={styles.subHeader}>Next 7 Days</Text>

      {visits.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>No visits scheduled.</Text>
          <Text style={styles.emptyHint}>
            Add events in Google Calendar — they'll appear here!
          </Text>
        </View>
      ) : (
        <FlatList
          data={visits}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => openCalendarApp(item)}
            >
              <View style={styles.dateTag}>
                <Text style={styles.dateText}>{formatDate(item.startDate)}</Text>
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.time}>
                  🕐 {formatTime(item.startDate)} – {formatTime(item.endDate)}
                </Text>
                {item.location && (
                  <Text style={styles.location}>📍 {item.location}</Text>
                )}
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity style={styles.refreshBtn} onPress={fetchCalendarEvents}>
        <Text style={styles.refreshText}>🔄 Refresh</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', color: '#F59E0B', marginTop: 40 },
  subHeader: { fontSize: 14, color: '#9CA3AF', marginBottom: 16 },
  card: {
    backgroundColor: '#1F2937', borderRadius: 12, marginBottom: 12,
    overflow: 'hidden', flexDirection: 'row',
  },
  dateTag: {
    backgroundColor: '#F59E0B', padding: 12,
    justifyContent: 'center', alignItems: 'center', width: 80,
  },
  dateText: { color: '#111827', fontWeight: 'bold', fontSize: 11, textAlign: 'center' },
  cardBody: { flex: 1, padding: 12 },
  title: { color: '#F9FAFB', fontSize: 16, fontWeight: '600' },
  time: { color: '#9CA3AF', fontSize: 13, marginTop: 4 },
  location: { color: '#6EE7B7', fontSize: 13, marginTop: 4 },
  loadingText: { color: '#9CA3AF', marginTop: 12 },
  errorText: { color: '#F87171', fontSize: 16 },
  emptyText: { color: '#9CA3AF', fontSize: 16 },
  emptyHint: { color: '#6B7280', fontSize: 13, marginTop: 8, textAlign: 'center' },
  retryBtn: {
    marginTop: 16, backgroundColor: '#F59E0B',
    paddingHorizontal: 24, paddingVertical: 10, borderRadius: 8,
  },
  retryText: { color: '#111827', fontWeight: 'bold' },
  refreshBtn: {
    backgroundColor: '#374151', padding: 14, borderRadius: 10,
    alignItems: 'center', marginTop: 8,
  },
  refreshText: { color: '#F59E0B', fontWeight: '600' },
});