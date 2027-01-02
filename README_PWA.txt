ZURA AUDIO PRO V2.4.3 — PWA OFFLINE
2 Januari 2027
DSP core ZURA DLMS V9.8.0 · 2 input × 2 output
Basis V2.4.2; penyempurnaan motion UI: transisi tombol/menu/panel lebih konsisten dan pendek, drawer mobile masuk/keluar, perpindahan bank EQ dengan native smooth scroll, gerakan fader/knob saat reset/ketik, tanpa easing saat drag atau pada telemetri. Render channel ganda dan penulisan DOM berulang dikurangi; snapshot preset digunakan kembali. Bevel tipis, kode 15 band PEQ/RTA, lensa LED redup dan ambang dBFS V2.4.2 tetap. DSP worklet identik byte-per-byte.
Default instalasi baru: Low latency / 48 kHz / fallback 1024. Preferensi tersimpan tetap dipakai.
Tidak ada fitur tuning tambahan; smoothing audio, FIR/limiter, preset dan dua tema dipertahankan. Native rAF tanpa pembatasan FPS; tidak ada klaim FPS atau latensi perangkat terukur.
Palet plot tetap terpisah dan identitas band PEQ tetap sama di seluruh tema; LED zonasi tetap dan terang sesuai level digital, status ON/OFF tetap hijau/merah. Navigasi GEQ tetap hanya menggeser bank.
Respons DSP, preset dan penyimpanan tetap kompatibel; uji digital lama vs baru dilakukan terpisah.
Pengujian perangkat fisik, latensi dan instalasi aktual belum terverifikasi.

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

FINAL OPTIMIZATION & STABILITY — BUILD 005
- Basis B003; player link YouTube eksperimental B004 tidak diteruskan. Share Tab desktop tetap.
- Pilih sumber berbeda saat RUNNING -> STOP, cek level/output, START ulang manual.
- Meter LED: hysteresis visual 0.22 dB; readout audio tetap aktual.
- Rotary: skip repaint nilai/opsi yang sama; cache pemetaan bin Phase Checker.
- Phase Checker: minimal dua pulsa per snapshot + dua pembacaan konsisten, reuse FFT workspace, invalidasi hasil lama saat perubahan/timeout.
- Measurement: cek sample rate, ACK, sumber broadband, routing dan input secara eksplisit.
- Layout mobile: kontrol measurement/phase lebih mudah dibaca; area sentuh 44 px.
- V2.1.0: 24 segmen LED per frekuensi, RMS estimasi dari channel post-DSP, FFT 32768 khusus GEQ; panel Calibration terpisah dihapus. Mic correction tetap tersedia di Measurement Lanjutan.
- Evaluasi digital, bukan jaminan audio/latensi fisik atau 60 fps di perangkat.
- PASS 480 konfigurasi crossover, 2960 pembanding kompleks, 40 uji cutoff aktual; PEQ 5 frekuensi; 16 uji respons phase/delay/FIR/all-pass; 4 sample rate delay; 4 mode limiter; 96 snapshot polaritas dan 48 penolakan sinyal.
- Regresi DOM/WebAudio terkontrol, integritas PWA dan cache lulus. Browser fisik/akustik masih perlu uji.

PENYEMPURNAAN BUILD 003
- Header DSP responsif: judul terpisah dari tombol, tab 2×2 pada layar kecil.
- Compressor: link dan status terstruktur, detector pada baris tersendiri.
- Advanced Dynamics: field dua kolom, satu kolom pada layar sangat sempit.

PENYEMPURNAAN BUILD 002
- PEQ: pilihan strip dan grafik sinkron dua arah.
- Ikon Measurement, Phase Checker dan Workspace unik.
- Font DSP diperbesar; slope 6–48 dB/oct untuk BW/Bessel, 12/24/36/48 untuk LR.
- Channel Link: 12 kelompok parameter, pilihan terpisah per pasangan. Routing/mute tetap independen.
- Hanya dua tema: ZURA dan Custom Theme (warna HEX/RGB bebas; backup lama dipertahankan).
- Core V9.8.0 asli; slope baru tidak didukung firmware ESP32 lama.

PENYEMPURNAAN BUILD SEBELUMNYA
- Phase Checker: pembanding referensi opsional, deteksi kesiapan perangkat,
  transport header mengikuti tes yang aktif, wave zoom lobe dan status raw mic.
- Measurement: panduan dapat dilipat, indikator kesiapan sesuai mode;
  shortcut RTA DSP ke pengukuran mic; koreksi mic di Measurement lanjutan.
- RTA: cache geometri band octave; visual native rAF dipertahankan.
  Readout tabel diperbarui terpisah untuk mengurangi DOM churn.
- Appearance: export/import tema, validasi dan Apply manual.
- System: EXPORT DIAGNOSTIK JSON tanpa media, device ID, atau preset.
- PWA: rilis V2.4.3 memiliki cache ID sendiri, cek update manual tanpa reload otomatis.

ANALYSIS EDITION
- Phase Checker: pulsa band-pass langsung dari AudioBufferSource
  ke output perangkat (bypass DSP software, tidak bergantung AudioWorklet).
  Pilih rentang, kiri/kanan/keduanya, mikrofon dan level (-40 hingga -6
  dBFS peak; default -20). Mulai dari volume amplifier kecil, gunakan
  crossover/proteksi hardware sesuai driver. TEST SUARA memakai generator
  tanpa mic; START TES mengaktifkan pulsa dan mic kontinu, STOP mengakhiri.
  Audio utama dihentikan jika masih aktif. Tidak ada monitor mic ke speaker.
  Spectrum dan waveform aktual; matched correlation dari snapshot mic
  diulang ~450 ms, dua hasil konsisten untuk tanda +/-. Bukan bukti absolut
  kabel atau sudut fase. Hasil lemah/ambigu/clip -> TIDAK YAKIN.
  Mic processing jika tidak terkonfirmasi OFF -> indikasi saja.
  Emergency/keluar menu/halaman tersembunyi menghentikan tes. Worker
  opsional; fallback analisis lokal. Tidak mengubah preset/setting DSP.
  Perangkat output mengikuti Audio Source jika didukung; dapat pilih
  default sistem melalui panel Perangkat output. Mic memerlukan izin.
  48 pengujian sintetis 4 rentang, 3 Fs dan 2 offset, kedua polaritas;
  tes fisik/browsing aktual masih diperlukan.
- RTA Live/Bass: power averaging OFF/0.25/1/3/10 s, FREEZE/RESUME dan
  overlay antarchannel 2x2. Freeze adalah snapshot visual, bukan data live
  untuk ekspor. Channel, sumber, resolusi atau Fs berubah -> kembali LIVE.
- Measurement: Phase & Impulse dan Subwoofer Tuning (20–250 Hz); pilih
  dua trace OUT PRE kompatibel untuk grafik total phase dan IR residual.
  Target curve preset Flat/tilt -0.5/-1/-2 dB/oct relatif terhadap 1 kHz.
  Target hanya panduan visual; tidak mengubah processing.
- Speaker Alignment / Auto EQ memakai preview asli dan guard APPLY/STOP.
  Measurement: SPL, Mic/Interface, Delay tetap tersedia; worksheet manual Calibration terpisah dihapus.
- Uji lifecycle UI/worker menggunakan test harness;
  bukan pengukuran nyata atau performa perangkat fisik.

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

UX SEJAK V1.9.1
- System > Appearance > Color Theme: ZURA (Default) dan Custom Theme.
- Pilih 6 warna (accent, background, panel, border, rotary, fader) via picker,
  HEX atau RGB, dengan 6 slot nama tersimpan. Warna ekstrem diadaptasi
  agar teks tetap terbaca. Slot dan tema tersimpan lokal, terpisah dari DSP.
- PEQ: sentuh band, kemudian geser 2 jari bersama ke atas untuk bandwidth
  lebih lebar (Q lebih rendah), ke bawah untuk lebih sempit (Q lebih tinggi).
  Geser satu jari untuk frekuensi/gain; scroll halaman di luar grafik.
- Workspace: COPY / STORE saat audio aktif, perubahan link / PASTE / UNDO /
  REDO / RECALL A-B saat STOP dan pengukuran selesai, mute dipertahankan.
- Tampilan Simple / Advanced; FOKUS GRAFIK untuk area PEQ besar,
  KELUAR FOKUS atau Escape untuk kembali, EMERGENCY STOP tetap tersedia.
- Visual full refresh native rAF, DPR hingga 3, transisi ringan.
- Uji perangkat fisik diperlukan untuk memverifikasi gesture dan FPS.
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

CHECKLIST EVALUASI (BELUM FINAL)
- Audio source, output, file/USB/Line-In, start/stop/emergency pada perangkat.
- Phase Checker: TEST SUARA dahulu; tes speaker normal dan terbalik dengan
  referensi yang sama; cek mic, rentang, dan gain rendah.
- Measurement, RTA, Graphic EQ LED: cek mode pilihan dan trace aktual.
- Desktop/tablet/hp: RTA/PEQ, gesture Q dua jari, double-tap fader, tema,
  menu DSP, preset dan Workspace; export diagnostik jika ditemukan bug.
- PWA: update seluruh paket, cek offline, start ulang dari ikon.

PEMERIKSAAN
Logika pemilihan sumber, navigasi, grafik/DSP numerik, paket dan SW
diperiksa dengan pengujian terkontrol. Rendering browser nyata, izin
audio, install Android/iOS, latensi, dan kompatibilitas hardware belum
divalidasi fisik. Gunakan volume rendah saat uji.
