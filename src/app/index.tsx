// src/app/index.tsx
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fetchWeatherByCity, WeatherData } from '@/services/weatherApi';

// Mapping kode cuaca WMO ke ikon dan deskripsi
const getWeatherInfo = (code: number) => {
  if (code === 0) return { label: 'Cerah', icon: 'sunny' as const };
  if (code <= 3) return { label: 'Berawan', icon: 'partly-sunny' as const };
  if (code <= 48) return { label: 'Berkabut', icon: 'cloudy' as const };
  if (code <= 67) return { label: 'Hujan', icon: 'rainy' as const };
  if (code <= 77) return { label: 'Salju', icon: 'snow' as const };
  if (code <= 82) return { label: 'Hujan Lebat', icon: 'rainy' as const };
  if (code <= 86) return { label: 'Salju', icon: 'snow' as const };
  if (code <= 99) return { label: 'Badai Petir', icon: 'thunderstorm' as const };
  return { label: 'Tidak Diketahui', icon: 'cloud' as const };
};

export default function WeatherScreen() {
  const [city, setCity] = useState<string>('Bandung');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (searchCity: string) => {
    if (!searchCity.trim()) return;
    Keyboard.dismiss();
    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherByCity(searchCity);
      setWeather(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal memuat data cuaca.';
      setError(message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const weatherInfo = weather ? getWeatherInfo(weather.weathercode) : null;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Cek Cuaca</Text>

      {/* Kolom Pencarian */}
      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama kota..."
          placeholderTextColor="#94a3b8"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={() => handleSearch(city)}
          returnKeyType="search"
        />
        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => handleSearch(city)}
        >
          <Ionicons name="search" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Status Loading dan Error */}
      {loading && (
        <ActivityIndicator
          size="large"
          color="#38bdf8"
          style={{ marginTop: 40 }}
        />
      )}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {/* Kartu Informasi Cuaca */}
      {!loading && weather && weatherInfo && (
        <View style={styles.card}>
          <Text style={styles.cityText}>
            {weather.city}
            {weather.country ? `, ${weather.country}` : ''}
          </Text>

          <Ionicons
            name={weatherInfo.icon}
            size={84}
            color="#facc15"
            style={styles.icon}
          />

          <Text style={styles.tempText}>
            {Math.round(weather.temperature)}°C
          </Text>
          <Text style={styles.descText}>{weatherInfo.label}</Text>

          <View style={styles.detailRow}>
            <Ionicons name="speedometer-outline" size={20} color="#cbd5e1" />
            <Text style={styles.detailText}>
              Angin: {weather.windspeed} km/j
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 20,
    textAlign: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  input: {
    flex: 1,
    color: '#f8fafc',
    paddingVertical: 12,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#0284c7',
    padding: 10,
    borderRadius: 8,
  },
  errorText: {
    color: '#f87171',
    textAlign: 'center',
    fontSize: 16,
    marginTop: 20,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  cityText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#e2e8f0',
  },
  icon: {
    marginVertical: 16,
  },
  tempText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  descText: {
    fontSize: 18,
    color: '#94a3b8',
    marginTop: 4,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#334155',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  detailText: {
    color: '#e2e8f0',
    fontSize: 14,
  },
});