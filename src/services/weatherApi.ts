// src/services/weatherApi.ts

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeatherByCity = async (
  cityName: string
): Promise<WeatherData> => {
  // 1. Cari koordinat kota menggunakan Open-Meteo Geocoding API
  const geoRes = await fetch(
    `${GEOCODING_URL}?name=${encodeURIComponent(cityName)}&count=1&language=id&format=json`
  );
  if (!geoRes.ok) {
    throw new Error('Gagal mencari lokasi kota.');
  }
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('Kota tidak ditemukan.');
  }

  const location = geoData.results[0];

  // 2. Ambil data cuaca berdasarkan latitude dan longitude
  const weatherRes = await fetch(
    `${FORECAST_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`
  );
  if (!weatherRes.ok) {
    throw new Error('Gagal mengambil data cuaca.');
  }
  const weatherData = await weatherRes.json();

  return {
    city: location.name,
    country: location.country || '',
    temperature: weatherData.current_weather.temperature,
    windspeed: weatherData.current_weather.windspeed,
    weathercode: weatherData.current_weather.weathercode,
  };
};
