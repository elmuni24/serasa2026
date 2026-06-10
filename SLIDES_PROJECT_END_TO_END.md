# PPT Proyek End-to-End (10–15 slide) — Warung Serasa + Kasir Coming Soon

## Pembagian 5 anggota
- **Anggota 1 (kamu)**: Slide 1–2
- **Anggota 2**: Slide 3–5
- **Anggota 3**: Slide 6–8
- **Anggota 4**: Slide 9–11
- **Anggota 5**: Slide 12–14

> Tiap slide: **Point (3–5 bullet)** + **Deskripsi 1 paragraf** + **Script presentasi**.

---

## Slide 1 — Judul & Konteks
**Point**
- Warung Serasa — digital menu & landing
- Built with: React + Vite + TypeScript
- Styling: Tailwind CSS
- Tambahan: Kasir coming soon

**Deskripsi (1 paragraf)**
Warung Serasa adalah aplikasi web untuk restoran/warung yang menampilkan informasi dan menu, dibuat dengan React (Vite + TypeScript) dan styling Tailwind untuk UI modern yang responsif. Selain halaman menu, projek ini ditambah fitur kasir sebagai tahap awal (coming soon) agar alur pemesanan bisa disimulasikan dari customer sampai admin.

**Script**
“Pada presentasi ini kami membahas project Warung Serasa, mulai dari struktur landing dan menu sampai fitur kasir coming soon yang menambahkan simulasi alur pemesanan.”

---

## Slide 2 — Struktur Halaman (End-to-End)
**Point**
- Halaman utama: `/` (Index)
- Halaman menu: `/menu`
- Halaman kasir: `/kasir`
- Halaman admin kasir: `/admin/kasir`
- 404: `NotFound`

**Deskripsi (1 paragraf)**
Project ini menggunakan React Router untuk memecah aplikasi menjadi beberapa halaman yang jelas: halaman utama berisi section Hero/About/Chefs/Footer, halaman menu khusus daftar makanan-minuman, serta halaman kasir untuk simulasi pemesanan. Pada sisi admin, daftar pesanan ditampilkan dan statusnya bisa diubah. Jika route tidak dikenal, aplikasi mengarah ke halaman 404.

**Script**
“Routing project kami sudah dibuat lengkap: home, menu, kasir, admin kasir, dan halaman 404 supaya alur user rapi dari awal sampai akhir.”

---

## Slide 3 — Komponen Utama UI
**Point**
- `Header` responsif (desktop & mobile)
- Section utama dipisah per komponen
- Loading state via `Suspense`
- Animasi AOS saat scroll

**Deskripsi (1 paragraf)**
UI project disusun dari komponen-komponen reusable. Header dibangun responsif untuk navigasi desktop dan mobile, sementara halaman utama mengatur urutan section memakai array configuration. Untuk meningkatkan UX, beberapa komponen dimuat dengan `lazy` dan ditampilkan dengan fallback menggunakan `Suspense`, serta animasi menggunakan AOS agar tampilan lebih hidup.

**Script**
“Di sisi UI, kami memisahkan komponen agar mudah dikelola, lalu memakai lazy loading + Suspense dan AOS untuk membuat pengalaman pengguna lebih nyaman.”

---

## Slide 4 — Halaman Menu (Sumber Konten)
**Point**
- `src/pages/Menu.tsx`: layout halaman
- `src/components/MenuItems.tsx`: data item menu
- Kartu menu berisi nama/kategori/harga/deskripsi/gambar
- Aksesibilitas gambar: alt dan loading lazy

**Deskripsi (1 paragraf)**nHalaman menu menampilkan kartu-kartu item yang terdiri dari informasi utama serta gambar. Data menu ada di `MenuItems.tsx` dan masing-masing item direpresentasikan sebagai kartu menggunakan komponen UI Card. Pendekatan ini memudahkan perubahan konten menu tanpa mengubah layout halaman.

**Script**
“Menu kami berbasis data kartu. Datanya ada di `MenuItems.tsx`, dan halaman `Menu.tsx` hanya mengatur layout serta menampilkan kartu menu.”

---

## Slide 5 — Admin vs Customer: Konsep Role
**Point**
- Role: customer dan admin
- Placeholder role switch
- Menggunakan localStorage untuk role
- Coming soon: tanpa autentikasi backend

**Deskripsi (1 paragraf)**
Untuk tahap coming soon, autentikasi nyata belum dibuat. Role customer/admin hanya ditangani sebagai placeholder menggunakan localStorage. Ini memungkinkan tim menguji flow end-to-end tanpa backend: user bisa berpindah peran untuk melihat bagaimana customer membuat order dan bagaimana admin merespons order tersebut.

**Script**
“Karena masih coming soon, role dibuat sederhana pakai localStorage. Ini penting supaya demo end-to-end bisa berjalan tanpa menunggu backend.”

---

## Slide 6 — Kasir Customer (`/kasir`)
**Point**
- Keranjang: daftar item + qty
- Total otomatis dihitung
- Tombol Pesan: simpan order
- Redirect ke admin kasir

**Deskripsi (1 paragraf)**
Halaman customer kasir berfokus pada proses pemesanan. User bisa mengubah qty pada keranjang, total harga dihitung otomatis, lalu menekan tombol Pesan untuk menyimpan order. Setelah menyimpan order, customer diarahkan ke halaman admin kasir agar pesanan bisa diproses.

**Script**
“Di `/kasir`, fokus kami adalah user journey: tambah item ke keranjang, atur qty, cek total, lalu kirim pesanan.”

---

## Slide 7 — Admin Kasir (`/admin/kasir`)
**Point**
- Daftar order dari localStorage
- Polling untuk refresh otomatis
- Tombol aksi status: Terima/Selesai/Batal
- Badge status + total omzet ringkas

**Deskripsi (1 paragraf)**
Admin kasir menampilkan daftar pesanan yang tersimpan sebelumnya. Karena belum ada backend, aplikasi memakai polling untuk memuat ulang data agar admin melihat perubahan tanpa refresh manual. Admin bisa melakukan transisi status sesuai alur sistem, dan tampilan badge status membuat proses kontrol lebih cepat.

**Script**
“Admin kasir kami fokuskan agar mudah memproses: admin tinggal lihat daftar order dan ubah statusnya sesuai urutan yang benar.”

---

## Slide 8 — Siklus Status Order (Pending → Done)
**Point**
- pending → accepted
- accepted → done
- done/canceled menutup aksi
- Konsistensi tombol sesuai status

**Deskripsi (1 paragraf)**
Order memiliki status yang jelas agar workflow tidak kacau. Transisi pending ke accepted menandakan pesanan diterima, lalu accepted ke done berarti pesanan selesai. Tombol aksi juga dinonaktifkan ketika status sudah tidak memungkinkan untuk diproses, sehingga alur tetap konsisten selama demo.

**Script**
“Kami buat siklus status agar workflow end-to-end terasa seperti kasir beneran: diterima dulu, baru selesai.”

---

## Slide 9 — Data Flow & Penyimpanan Coming Soon
**Point**
- Key localStorage: `__kasir_role__` & `__kasir_orders__`
- Format order: items, total, createdAt, status
- Tanpa backend: end-to-end via browser storage
- Cocok untuk demo & validasi UX

**Deskripsi (1 paragraf)**
Untuk tahap coming soon, data order dan role disimpan di localStorage. Format order mencakup daftar item, qty, total harga, waktu pembuatan, serta status. Dengan begitu, customer bisa membuat order dan admin bisa melihatnya langsung. Pendekatan ini cocok untuk validasi UX dan presentasi awal sebelum membangun backend dan database.

**Script**
“Data flow end-to-end kami jalankan lewat localStorage supaya fitur kasir bisa dites langsung dari sisi user dan admin.”

---

## Slide 10 — Performa & UX di Frontend
**Point**
- Lazy loading + Suspense
- Komponen skeleton sebagai fallback
- Animasi AOS
- UI konsisten via Tailwind & komponen UI

**Deskripsi (1 paragraf)**
Project ini menjaga UX dengan memanfaatkan lazy loading untuk halaman/komponen, sehingga waktu load terasa lebih ringan. Pada saat komponen belum siap, digunakan skeleton/loading fallback. Tailwind memastikan tampilan konsisten, sedangkan AOS memberikan efek animasi yang membuat tampilan lebih modern tanpa mengorbankan struktur.

**Script**
“Dari sisi UX, kami menggunakan lazy loading + skeleton dan animasi AOS supaya tampilan terasa cepat dan rapi.”

---

## Slide 11 — Kelebihan Arsitektur (Maintainable)
**Point**
- Pemisahan halaman per fitur
- Komponen UI reusable (Card, Button, Toast, Tooltip)
- Struktur folder: pages/components/hooks/lib
- Mudah diperluas jadi kasir real

**Deskripsi (1 paragraf)**
Arsitektur dibuat modular: pages bertanggung jawab pada halaman, components untuk UI dan logic yang bisa dipakai ulang, serta hooks/lib untuk fungsi bantu. Struktur ini memudahkan pengembangan lanjutan seperti mengganti localStorage dengan backend, menambah autentikasi, atau memperbaiki flow add-to-cart dengan data produk yang lebih formal.

**Script**
“Struktur project kami modular supaya gampang dikembangkan, misalnya tinggal ganti data layer dari localStorage ke API.”

---

## Slide 12 — Roadmap Pengembangan Kasir
**Point**
- Auth admin & customer
- Backend + database
- Add-to-cart tombol proper
- Print struk / integrasi kasir

**Deskripsi (1 paragraf)**
Roadmap berikutnya adalah membuat kasir lebih realistis: menambahkan autentikasi, menyediakan backend untuk menyimpan order dan status, serta menyempurnakan flow add-to-cart menggunakan struktur data produk yang benar. Setelah itu, fitur fisik seperti print struk dan integrasi perangkat kasir bisa ditambahkan untuk kebutuhan operasional.

**Script**
“Yang masih coming soon akan kita upgrade bertahap: login beneran, backend, lalu add-to-cart dan fitur operasional seperti print struk.”

---

## Slide 13 — Rencana Demo (Skenario Presentasi)
**Point**
- Customer: buka `/kasir` dan pilih item
- Atur qty + cek total
- Klik Pesan → pindah ke admin
- Admin: ubah status order

**Deskripsi (1 paragraf)**
Skenario demo dibuat ringkas supaya tetap menarik dan mudah diikuti. Customer masuk ke halaman kasir, menambahkan beberapa item, mengatur qty, dan melakukan pemesanan. Setelah itu admin membuka halaman admin kasir untuk melihat daftar order dan melakukan perubahan status sesuai alur yang sudah ditentukan.

**Script**
“Demo kami dibuat step-by-step biar aman: customer buat order, admin memproses status sampai selesai.”

---

## Slide 14 — Closing
**Point**
- Aplikasi sudah end-to-end sampai status order
- Coming soon siap diupgrade
- Terima kasih

**Deskripsi (1 paragraf)**
Keseluruhan project menggabungkan landing menu yang rapi dengan fitur kasir coming soon yang menyediakan alur pemesanan end-to-end. Walaupun masih tahap awal (tanpa backend), workflow sudah terbukti berjalan: customer membuat pesanan dan admin memproses statusnya. Dengan struktur modular, project ini siap dikembangkan menjadi sistem kasir yang lebih lengkap.

**Script**
“Terima kasih, kami harap project ini membantu sebagai konsep kasir yang siap dikembangkan menjadi versi produksi.”

---

## Notes (untuk modifikasi cepat)
- Jika dibutuhkan maksimal **10 slide**, gabungkan Slide 3+4, Slide 6+7, dan Slide 10+11.
- Kalau dosen meminta fokus “identifikasi → eksekusi”, kamu bisa tambahkan 1 slide sebelum Slide 6 yang menjelaskan “hasil identifikasi proses kasir” (tapi tetap jaga total slide ≤15).

