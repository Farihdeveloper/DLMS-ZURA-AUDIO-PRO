ZURA AUDIO PRO V1.9.0 — PWA OFFLINE
31 Desember 2026
DSP core ZURA DLMS V9.8.0 · 2 input × 2 output

PAKAI SEBAGAI PWA (ANDROID / TABLET / iOS)
1. Ekstrak ZIP seluruhnya. Jangan hanya buka index.html melalui file://.
2. Upload index.html, sw.js, manifest.webmanifest dan semua PNG ke SATU
   folder hosting statis HTTPS, sebaiknya folder baru /zura-pro/ agar tidak
   bertabrakan dengan PWA DLMS lama. Jangan ubah atau kehilangan nama file.
3. Buka alamat HTTPS folder itu, misalnya https://domain-anda/zura-pro/.
4. Tunggu instalasi cache awal. Di menu System, buka System & Diagnostics
   dan gunakan CEK OFFLINE. Jika diminta, buka ulang saat suara berhenti.
5. Android Chrome / Edge: menu browser → Instal aplikasi / Tambahkan ke
   layar utama. Jika tombol INSTALL ZURA PRO muncul di System, bisa dipakai.
   iPhone/iPad Safari: Bagikan → Tambahkan ke Layar Utama.
6. Setelah OFFLINE SIAP, coba tutup aplikasi, matikan internet, buka kembali
   ikon aplikasi. Pilih file lokal milik Anda atau generator untuk uji.
   Volume awal rendah, output benar, emergency stop mudah dijangkau.

UJI LOKAL DI PC (TANPA HOSTING)
Ekstrak lalu jalankan dari folder ekstrak:
    python -m http.server 8080
Buka http://localhost:8080/ pada Chrome/Edge. HTTPS diperlukan untuk
akses dari smartphone melalui jaringan; http://alamat-IP-LAN biasa
bukan secure context PWA. Paket versi ini belum dipublikasikan; gunakan origin GitHub Pages yang sudah ada.

MEASUREMENT TERARAH
- Default RTA Mikrofon; pilih mic dan START UKUR.
- Speaker Alignment / Auto EQ memakai PRE Internal DSP + Mic.
  Mute output lain, gunakan pink noise dengan level rendah dan ikuti
  panduan masing-masing mode. Simpan trace dari pengukuran aktual.
- SPL Meter memerlukan referensi SPL fisik untuk satuan SPL.
- Lanjutan membuka mode dual channel dan semua kontrol analisis.
- Pengukuran snapshot 6 detik dan alat lama tetap tersedia melalui
  panel lipat. Switching mode tidak mengubah DSP/routing/gain/mute,
  dan diblokir selama pengukuran aktif. Preview tidak auto-apply.
- Apply tetap mengikuti seluruh pengaman asli V9.8.0. Khusus alignment,
  trace historis atau konfigurasi yang berbeda hanya dapat digunakan
  untuk preview jika pengaman asli tidak mengizinkan apply.

TEMA V1.9.0
- System > Appearance > Color Theme: enam tema warna.
- Pilihan disimpan lokal terpisah dari preset audio. Default ZURA Orange.
- Ganti tema saat audio berjalan tanpa mengubah DSP atau transport.
- LED level, indikator ON/OFF, warna channel dan grafik DSP tetap.

PROTEKSI OUTPUT (SEJAK V1.8.2)
- Pada START output digital ditahan 20 ms lalu naik dengan ramp 65 ms;
  normal STOP turun ke nol 45 ms. Tidak menambah buffer saat playback stabil.
- Emergency STOP, fault dan perubahan output terdeteksi tetap tutup gate
  segera. Perubahan default output hanya dapat dideteksi bila browser
  melaporkan perangkat atau sinkchange; mulai kembali secara manual.
- Pop analog dari jack/DAC/dongle tidak dapat dijamin hilang oleh software.
  Turunkan gain/mute amplifier sebelum colok atau lepas kabel.
- Low-cut 5 Hz (DC) tetap pilihan untuk Line-In. Tidak menambah filter wajib
  maupun mengubah kode sample-processing DSP V9.8.0.
- Klik/ketuk ganda pada master gain, PEQ, GEQ dan routing kembali ke 0 dB,
  tanpa mengubah mute/bypass. Drag tetap aktif.
- Uji digital: impulse flat 0 sampel delay tambahan pada core (44.1/48/96/
  192 kHz); 5 frekuensi 20..20 kHz pada 48 kHz, flat dan PEQ +6 dB sesuai
  hingga <0.001 dB. 270 titik model crossover, 248 titik GEQ, respons
  cutoff aktual BW/LR/Bessel 48 kHz, FIR/limiter/precision lulus.
  128 sampel/48 kHz = 2.67 ms durasi blok, bukan latensi total hardware.
  FIR, look-ahead, delay manual, browser, driver, ADC/DAC menambah delay.

CATATAN AUDIO
- App shell, ikon, DSP dan UI tersedia setelah cache awal selesai.
- File audio lokal tetap dipilih dari perangkat; PWA tidak mencache file
  musik pengguna. Playlist file harus dipilih ulang bila sesi ditutup.
- YouTube/tab memakai capture tab yang diizinkan pengguna, bukan download
  audio. API capture tab dengan audio umumnya didukung pada desktop;
  dukungan smartphone/tablet bergantung browser/OS dan mungkin tidak ada.
  Streaming eksternal tidak tersedia tanpa koneksi internet.
- Line-In / USB audio, pemilihan perangkat, measurement dan wake lock
  bergantung pada izin, perangkat, browser, dan OS. Pemasangan PWA tidak
  menghapus batasan browser. Aplikasi tidak menjamin audio background.
- Export preset sebelumnya, lalu import dalam PWA. Penyimpanan HTML lokal
  dan PWA pada origin baru terpisah. Jangan hapus data/cache situs lama.
- Untuk update gunakan satu paket lengkap, jangan campur versi. Worker
  menyimpan shell versi utuh; tidak memuat ulang halaman yang sedang jalan.
- PWA bukan APK native dan bukan firmware ESP32.

PEMERIKSAAN
Logika pemilihan sumber, navigasi, grafik/DSP numerik, paket dan SW
diperiksa dengan pengujian terkontrol. Rendering browser nyata, izin
audio, install Android/iOS, latensi, dan kompatibilitas hardware belum
divalidasi fisik. Gunakan volume rendah saat uji.
