# Aplikasi Ramalan Cuaca

Aplikasi mobile untuk melihat cuaca terkini suatu kota. Dibuat dengan React Native (Expo), TypeScript, dan data dari Open-Meteo API yang gratis dan tidak memerlukan API key.

**Nama**:Windi Lestari
**npm**:41155050240019

## Deskripsi

Pengguna memasukkan nama kota, lalu aplikasi mencari koordinat kota tersebut (Geocoding API) dan mengambil data cuaca terkini berdasarkan koordinatnya (Forecast API). Hasilnya ditampilkan dalam kartu berisi nama kota, ikon cuaca, suhu, deskripsi cuaca, dan kecepatan angin.

## Fitur

- Pencarian cuaca berdasarkan nama kota.
- Kota awal otomatis dimuat saat aplikasi dibuka (Bandung).
- Menampilkan suhu (°C), kondisi cuaca, dan kecepatan angin (km/j).
- Ikon cuaca otomatis menyesuaikan kode cuaca WMO (cerah, berawan, berkabut, hujan, salju, badai petir).
- Indikator loading saat data diambil.
- Pesan error jika kota tidak ditemukan atau koneksi gagal.

## Unduh Aplikasi (APK)

**[Unduh APK Aplikasi Cuaca](GANTI_DENGAN_LINK_APK)**

Cara memasang di HP Android:

1. Buka link di atas dari HP, lalu unduh file `.apk`.
2. Buka file yang sudah diunduh.
3. Jika diminta, izinkan **Install dari sumber tidak dikenal** untuk browser atau pengelola file yang dipakai.
4. Tekan **Pasang** dan tunggu sampai selesai, lalu buka aplikasi **weather-app**.

Aplikasi memerlukan koneksi internet untuk mengambil data cuaca.

APK dibuat menggunakan Expo Application Services (EAS) dengan perintah:

```
eas build -p android --profile preview
```

## Teknologi

| Komponen | Keterangan |
| --- | --- |
| Framework | React Native dengan Expo |
| Bahasa | TypeScript (.ts dan .tsx) |
| Navigasi | Expo Router (template bawaan Expo) |
| Ikon | @expo/vector-icons (Ionicons) |
| Sumber data | Open-Meteo Geocoding API dan Forecast API |

## Struktur File

```
weather-app/
├── src/
│   ├── app/
│   │   └── index.tsx          # Layar utama cuaca
│   └── services/
│       └── weatherApi.ts      # Tipe data dan pemanggilan API
├── package.json
└── README.md
```

## Endpoint API yang Digunakan

| Fungsi | URL |
| --- | --- |
| Cari koordinat kota | `https://geocoding-api.open-meteo.com/v1/search?name={kota}&count=1&language=id&format=json` |
| Cuaca terkini | `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true` |

## Cara Instalasi dan Menjalankan

Prasyarat: Node.js terpasang, serta aplikasi Expo Go di HP atau emulator.

1. Buat proyek Expo:
   ```
   npx create-expo-app@latest weather-app
   ```
2. Masuk ke folder proyek:
   ```
   cd weather-app
   ```
3. Pasang ikon (jika belum ada):
   ```
   npx expo install @expo/vector-icons react-native-safe-area-context
   ```
4. Buat folder `src/services`, lalu salin `weatherApi.ts` ke dalamnya.
5. Ganti isi `src/app/index.tsx` dengan file `index.tsx` dari tugas ini.
6. Jalankan aplikasi:
   ```
   npx expo start
   ```
7. Pindai kode QR dengan Expo Go, atau tekan `a` untuk emulator Android.

HP dan komputer perlu terhubung ke internet, karena data cuaca diambil langsung dari API.

## Cara Penggunaan

1. Saat dibuka, aplikasi menampilkan cuaca Bandung.
2. Ketik nama kota lain pada kolom pencarian, misalnya "Jakarta".
3. Tekan tombol kaca pembesar atau tombol Search di keyboard.
4. Kartu cuaca akan menampilkan hasil untuk kota tersebut.
5. Jika kota tidak ditemukan, muncul pesan "Kota tidak ditemukan."

## Tampilan Aplikasi (Bukti Screenshot)

### 1. Android studio
![Cuaca awal](screenshots/awal.png.jpeg)

### 2. Apk yang sudah di download
![Pencarian kota](screenshots/tampilan.png.jpeg)

## Pengembangan Lanjutan (Saran)

- Prakiraan cuaca beberapa hari ke depan.
- Cuaca berdasarkan lokasi GPS perangkat.
- Menyimpan daftar kota favorit.
- Tampilan tema terang dan gelap.
