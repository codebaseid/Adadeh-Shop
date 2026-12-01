# Adadeh Shop

Katalog skincare dan perawatan diri berbasis HTML, CSS, dan Vanilla JavaScript. Keranjang, preferensi voucher/kurir, dan riwayat pesanan disimpan di `localStorage`.

Checkout menghasilkan invoice serta ringkasan pesanan untuk dikirim sendiri ke WhatsApp toko `089517607419`. Tautan WhatsApp tidak mengirim pesan otomatis; pembeli tetap perlu menekan tombol kirim. Voucher `ADADEH10`, ongkos kirim, biaya layanan, tujuan pembayaran, dan checkout merupakan simulasi. Status “sudah dibayar” adalah konfirmasi pembeli dan tidak diverifikasi otomatis—jangan melakukan transfer berdasarkan detail simulasi.

## Jalankan lokal

Buka `index.html` langsung di browser. Seluruh file aplikasi menggunakan path relatif dan tidak memerlukan proses build.

## Deploy ke GitHub Pages

1. Buat repository GitHub dan unggah `index.html`, `style.css`, `script.js`, serta `README.md` ke branch yang akan dipublikasikan.
2. Buka **Settings → Pages** pada repository.
3. Di bagian **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch publikasi (misalnya `main`) dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu proses publikasi selesai, kemudian buka URL GitHub Pages yang ditampilkan pada halaman tersebut.

Google Fonts digunakan sebagai peningkatan visual; jika tidak tersedia, font fallback sistem tetap digunakan.
