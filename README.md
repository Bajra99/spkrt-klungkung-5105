# SPKRT 2027 - BPS Kabupaten Klungkung (5105)

Aplikasi web statis offline-first (PWA) untuk petugas lapangan (PPL & PML) **Survei Pola Konsumsi Rumah Tangga (SPKRT) 2027** di **BPS Kabupaten Klungkung (5105)**.

Disusun mengacu pada pedoman resmi BPS RI:
- **Buku 2** (21 Oktober 2026): Pedoman Pemutakhiran (`VPKRT27-P`) dan Pengisian `VPKRT27-BL` & `VPKRT27-BLp`.
- **Buku 4** (23 Oktober 2026): Pedoman Pemeriksaan Dokumen oleh PML.
- **Buku 5** (Revisi Pelatihan Innas): Master Kode Komoditas dan Kualitas SPKRT 2027 (**40.990 baris kode**).

## Fitur Utama
1. **Beranda:** Pencarian global 1 pintu (aturan BL/BLp sekaligus kode 10 digit Buku 5), Kuis Kilat 10 Detik, 15 Aturan Emas, 5W+1H, dan FAQ lapangan.
2. **Kamus & Buku 5:**
   - **Cek Cepat BL/BLp:** 91 kasus rawan anomali termasuk komoditas lokal Bali/Klungkung (*Canang Sari* `1122013001`, *Hio/Dupa* `1122008001`, *Endek Bali Klungkung* `0211008020`, *Kain Kamen* `0211014001`, *Punia/Sumbangan* `1211020001`, *Tuak* `0131001001`).
   - **Master Kode Buku 5:** Pencarian cepat 40.990 kode (Kelompok 01-12), toleran salah ketik (*fuzzy search*), tombol salin 10 digit / 3 digit, dan pin favorit PML.
3. **Anti-Anomali:** Ceklis 29 item berbasis profil rumah tangga dengan preset alasan yang menyusun otomatis teks **Catatan Blok III BL & Hal. 4 BLp**.
4. **Cara Isi & Kalkulator:** Panduan kolom `VPKRT27-BL` (10 kolom) & `VPKRT27-BLp` (6 kolom), aturan salin `BLp -> BL`, kode Cara Perolehan (`1-6`), Jenis Pasar (`1-5`), Blok IV (`ARTE/ARTL/Bukan ART`), dan kalkulator 9 kotak angka rata kanan.
5. **Petugas:** Manajer multi-ruta sampel, jadwal K1-K6 (Triwulan I-IV), 13 ceklis konsistensi PML, salin ringkasan WA, cetak, dan **Ekspor/Impor Backup JSON**.

## Cara Pasang di HP Petugas (Mode Offline)
1. Buka tautan GitHub Pages di browser Chrome/Safari HP.
2. Pilih menu browser -> **Tambahkan ke Layar Utama (Install App)**.
3. Setelah terpasang, aplikasi dapat dipakai **100% offline** di wilayah sinyal lemah (termasuk Nusa Penida).

## Publikasi GitHub Pages
1. Push repository ini ke GitHub (visibilitas **Public**).
2. Buka **Settings -> Pages -> Build and deployment -> Branch: `main` / `/ (root)` -> Save**.
