import React, { useState } from 'react';
import {
  View, Text, StyleSheet,
  TouchableOpacity, Linking, ScrollView
} from 'react-native';
import { sites } from '../data/dummyData';

export default function MapScreen() {
  const [selectedSite, setSelectedSite] = useState<null | typeof sites[0]>(null);

  const openGoogleMaps = (lat: number, lng: number) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🗺️ Site Navigation</Text>
      <Text style={styles.subHeader}>Select a site to navigate</Text>

      <ScrollView>
        {sites.map(site => (
          <TouchableOpacity
            key={site.id}
            style={[styles.card, selectedSite?.id === site.id && styles.cardSelected]}
            onPress={() => setSelectedSite(site)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.siteName}>📍 {site.name}</Text>
              <Text style={styles.capacity}>⚡ {site.capacity}</Text>
            </View>
            <Text style={styles.coords}>
              Lat: {site.location.lat}, Lon: {site.location.lng}
            </Text>

            {selectedSite?.id === site.id && (
              <TouchableOpacity
                style={styles.navigateBtn}
                onPress={() => openGoogleMaps(site.location.lat, site.location.lng)}
              >
                <Text style={styles.navigateText}>🧭 Navigate in Google Maps</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827', padding: 16 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#F59E0B', marginTop: 40 },
  subHeader: { fontSize: 14, color: '#9CA3AF', marginBottom: 16 },
  card: {
    backgroundColor: '#1F2937', borderRadius: 12,
    padding: 16, marginBottom: 12, borderWidth: 2, borderColor: 'transparent'
  },
  cardSelected: { borderColor: '#F59E0B' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  siteName: { color: '#F9FAFB', fontWeight: 'bold', fontSize: 15, flex: 1 },
  capacity: { color: '#6EE7B7', fontSize: 13 },
  coords: { color: '#9CA3AF', fontSize: 12, marginBottom: 8 },
  navigateBtn: {
    backgroundColor: '#F59E0B', padding: 12,
    borderRadius: 8, alignItems: 'center', marginTop: 8,
  },
  navigateText: { color: '#111827', fontWeight: 'bold' },
});