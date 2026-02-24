import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ActivityIndicator
} from 'react-native';
import * as Location from 'expo-location';
import { useDispatch, useSelector } from 'react-redux';
import { setLocation, setCheckedIn, setLoading, setError, setMessage } from '../store/locationSlice';
import { RootState } from '../store/store';

// Example solar farm location
const SOLAR_FARMS = [
  { id: 'site_01', name: 'Bhadla Solar Park', latitude: 27.5362, longitude: 71.9167, radius: 500 },
  { id: 'site_02', name: 'Pavagada Solar Park', latitude: 14.1666, longitude: 77.4333, radius: 500 },
  { id: 'site_03', name: 'Kurnool Ultra Mega Solar Park', latitude: 15.6815, longitude: 78.1516, radius: 500 },
];

const SOLAR_FARM = SOLAR_FARMS[1]; // Pavagada is closest to Kerala

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function CheckInScreen() {
  const dispatch = useDispatch();
  const { latitude, longitude, checkedIn, loading, error, message } =
    useSelector((state: RootState) => state.location);

  const handleCheckIn = async () => {
    dispatch(setLoading(true));
    dispatch(setMessage(null));
    dispatch(setError(null));

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        dispatch(setError('Location permission denied'));
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const { latitude, longitude } = location.coords;
      dispatch(setLocation({ latitude, longitude }));

      const distance = getDistance(
        latitude,
        longitude,
        SOLAR_FARM.latitude,
        SOLAR_FARM.longitude
      );

      if (distance <= SOLAR_FARM.radius) {
        dispatch(setCheckedIn(true));
        dispatch(setMessage(`✅ Successfully checked in at ${SOLAR_FARM.name}!`));
      } else {
        dispatch(setCheckedIn(false));
        dispatch(
          setMessage(
            `❌ You are ${Math.round(distance)}m away. Must be within 500m to check in.`
          )
        );
      }
    } catch (err) {
      dispatch(setError('Failed to get location. Please try again.'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📍 Site Check-In</Text>
      <Text style={styles.subHeader}>{SOLAR_FARM.name}</Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Site Location</Text>
        <Text style={styles.infoText}>Lat: {SOLAR_FARM.latitude}</Text>
        <Text style={styles.infoText}>Lon: {SOLAR_FARM.longitude}</Text>
        <Text style={styles.infoText}>Required radius: 500m</Text>
      </View>

      {latitude && longitude && (
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Your Location</Text>
          <Text style={styles.infoText}>Lat: {latitude.toFixed(6)}</Text>
          <Text style={styles.infoText}>Lon: {longitude.toFixed(6)}</Text>
        </View>
      )}

      {message && (
        <View style={[styles.messageCard, checkedIn ? styles.success : styles.failure]}>
          <Text style={styles.messageText}>{message}</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleCheckIn}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#111827" />
        ) : (
          <Text style={styles.buttonText}>
            {checkedIn ? '✅ Checked In!' : '📍 Check In Now'}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827', padding: 16 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#F59E0B', marginTop: 40 },
  subHeader: { fontSize: 14, color: '#9CA3AF', marginBottom: 16 },
  infoCard: {
    backgroundColor: '#1F2937', borderRadius: 12,
    padding: 16, marginBottom: 12,
  },
  infoTitle: { color: '#F59E0B', fontWeight: 'bold', marginBottom: 8 },
  infoText: { color: '#9CA3AF', fontSize: 13, marginBottom: 4 },
  messageCard: { borderRadius: 12, padding: 16, marginBottom: 12 },
  success: { backgroundColor: '#065F46' },
  failure: { backgroundColor: '#7F1D1D' },
  messageText: { color: '#F9FAFB', fontWeight: '600', textAlign: 'center' },
  errorCard: {
    backgroundColor: '#7F1D1D', borderRadius: 12,
    padding: 16, marginBottom: 12,
  },
  errorText: { color: '#F87171', textAlign: 'center' },
  button: {
    backgroundColor: '#F59E0B', padding: 16,
    borderRadius: 12, alignItems: 'center', marginTop: 8,
  },
  buttonDisabled: { backgroundColor: '#92400E' },
  buttonText: { color: '#111827', fontWeight: 'bold', fontSize: 16 },
});