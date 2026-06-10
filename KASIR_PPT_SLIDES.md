# Slide PPT (10–15) — Kasir Coming Soon (Warung Serasa)

## Tim (5 orang)
- **Anggota 1 (kamu)**: Slide 1–2 (Pendahuluan & Ringkasan)
- **Anggota 2**: Slide 3–5 (Role & Flow Customer)
- **Anggota 3**: Slide 6–8 (Flow Admin & Status Order)
- **Anggota 4**: Slide 9–11 (Arsitektur Frontend & Data Storage)
- **Anggota 5**: Slide 12–14 (Roadmap, Testing Demo, Closing)

> Format: tiap slide ada **Judul**, **Point (3–5 bullet)**, **Deskripsi 1 paragraf**, dan **Script presentasi**.

---

## Slide 1 — Judul
**Point**
- Warung Serasa — Website Restoran
- Fitur tambahan: Aplikasi Kasir (Coming Soon)
- Role: Customer & Admin
- Tujuan: mempercepat proses pemesanan

**Deskripsi (1 paragraf)**
Project ini adalah website restoran berbasis React (Vite + TypeScript) untuk menampilkan menu dan informasi warung, lalu ditambahkan fitur kasir yang masih tahap awal (coming soon) untuk simulasi alur pemesanan.

**Script**
“Halo, kami mempresentasikan Warung Serasa dan tambahan fitur Kasir yang kami buat sebagai coming soon. Kasir ini punya dua role: customer untuk membuat order dan admin untuk melihat serta mengelola status pesanan.”

---

## Slide 2 — Ringkasan Fitur yang Dibuat
**Point**
- Halaman Customer: `/kasir`
- Halaman Admin: `/admin/kasir`
- Keranjang + total harga
- Status pesanan: pending/accepted/done/canceled

**Deskripsi (1 paragraf)**
Kami menambahkan dua halaman utama agar pengguna bisa merasakan workflow kasir: customer menambahkan item ke keranjang lalu menekan tombol pesan, sedangkan admin memantau daftar pesanan dan mengubah statusnya secara langsung.

**Script**
“Pada slide ini, fitur yang sudah dibuat adalah dua halaman: customer di `/kasir` untuk keranjang dan proses pemesanan, serta admin di `/admin/kasir` untuk daftar pesanan dan perubahan status.”

---

## Slide 3 — Role Switch (Placeholder)
**Point**
- Menggunakan localStorage untuk role
- Tombol switch: Customer/Admin
- Tanpa autentikasi backend (coming soon)
- Simulasi sesuai kebutuhan demo

**Deskripsi (1 paragraf)**
Karena kasir masih tahap awal, autentikasi belum dibuat sepenuhnya. Role customer atau admin disimpan di localStorage sehingga user bisa berpindah tampilan untuk menguji flow kasir dari sisi customer dan admin tanpa login sungguhan.

**Script**
“Kami pakai role switch sederhana. Saat user memilih Customer atau Admin, role tersimpan di localStorage, jadi tampilan berpindah dan memudahkan demo workflow kasir.”

---

## Slide 4 — Flow Customer: Mulai dari Menu
**Point**
- Customer membuka halaman `/kasir`
- Menu tetap tampil seperti halaman menu
- Coming soon: klik kartu untuk tambah item
- Keranjang otomatis bertambah

**Deskripsi (1 paragraf)**
Customer mengakses halaman kasir, lalu melihat daftar menu. Untuk versi coming soon, penambahan item ke keranjang dilakukan dengan cara klik kartu menu, sehingga user bisa langsung merasakan proses “add to cart” tanpa perlu tombol khusus pada data menu.

**Script**
“Flow customer dimulai dari halaman `/kasir`, menu ditampilkan seperti biasa, lalu untuk coming soon kami menggunakan klik pada kartu menu untuk menambahkan item ke keranjang.”

---

## Slide 5 — Flow Customer: Keranjang & Pesan
**Point**
- Keranjang: qty, pengurangan, penambahan
- Total dihitung otomatis
- Tombol Pesan hanya aktif untuk customer
- Setelah pesan → redirect ke admin kasir

**Deskripsi (1 paragraf)**
Keranjang menampilkan daftar item beserta jumlahnya. User dapat menambah atau mengurangi qty, total harga dihitung otomatis, dan tombol pesan hanya aktif saat role customer. Saat tombol pesan diklik, order disimpan lalu user diarahkan ke halaman admin agar pesanan terlihat.

**Script**
“Di halaman `/kasir`, customer bisa mengatur qty di keranjang dan melihat total otomatis. Setelah klik Pesan, order tersimpan dan langsung diarahkan ke halaman admin kasir untuk verifikasi.”

---

## Slide 6 — Flow Admin: Lihat Daftar Pesanan
**Point**
- Admin buka `/admin/kasir`
- Membaca daftar order dari localStorage
- Ada polling otomatis untuk update
- Menampilkan statistik sederhana

**Deskripsi (1 paragraf)**
Admin membaca pesanan dari localStorage dan menampilkannya dalam daftar. Karena belum ada backend, admin menggunakan polling agar tampilan tetap mengikuti perubahan pesanan dari customer. Selain daftar pesanan, admin juga melihat ringkasan jumlah pending/accepted/done dan omzet non-canceled.

**Script**
“Admin membuka `/admin/kasir`, lalu aplikasi membaca order dari localStorage. Ada polling supaya daftar pesanan bisa berubah tanpa refresh manual, dan kami tampilkan juga ringkasan statistik.”

---

## Slide 7 — Status Pesanan & Transisi
**Point**
- pending → accepted
- accepted → done
- opsi canceled
- tombol dinonaktifkan sesuai status

**Deskripsi (1 paragraf)**
Setiap order memiliki status. Admin mengubah status menggunakan tombol yang hanya aktif sesuai kondisi saat ini agar alur tetap konsisten: order yang masih pending bisa diterima, setelah accepted baru bisa diselesaikan, sedangkan canceled bisa diberikan sesuai kebutuhan demo.

**Script**
“Status pesanan dibuat jelas: pending ke accepted, kemudian accepted ke done. Tombolnya kami nonaktifkan sesuai status agar admin tidak melakukan transisi yang salah.”

---

## Slide 8 — Contoh Tampilan Admin (Apa yang Dilihat)
**Point**
- Identitas order: ID singkat
- Waktu pembuatan
- daftar item per order
- total & badge status

**Deskripsi (1 paragraf)**
Pada tampilan admin, tiap order menampilkan ID pesanan, waktu dibuat, daftar item dengan qty, total harga, serta badge status berwarna. Ini memudahkan admin untuk memproses pesanan satu per satu berdasarkan visual ringkas.

**Script**
“Admin melihat ID order, waktu, daftar item beserta qty, total harga, dan badge status. Jadi proses pengelolaan pesanan lebih cepat saat demo.”

---

## Slide 9 — Arsitektur Frontend (Ringkas)
**Point**
- React Router untuk navigation
- Komponen kasir terpisah: `Kasir`, `AdminKasir`
- UI memakai Tailwind
- Suspense/lazy untuk performa loading

**Deskripsi (1 paragraf)**
Secara arsitektur, fitur kasir dibangun sebagai halaman terpisah menggunakan React Router. UI kasir dibungkus komponen agar maintainable, styling memanfaatkan Tailwind agar konsisten, dan page component dimuat lazy supaya pengalaman pengguna tetap responsif.

**Script**
“Secara frontend, kami memisahkan kasir menjadi dua halaman: `Kasir` dan `AdminKasir` dengan routing. UI memakai Tailwind, dan komponen dimuat secara lazy untuk menjaga performa.”

---

## Slide 10 — Data Layer (localStorage) untuk Coming Soon
**Point**
- Orders disimpan: `__kasir_orders__`
- Role disimpan: `__kasir_role__`
- Format order: items + total + status
- Tanpa backend, fokus UX flow

**Deskripsi (1 paragraf)**
Data kasir pada fase coming soon disimpan di localStorage. Orders memiliki struktur berisi daftar item, total, waktu dibuat, dan status pesanan. Penggunaan localStorage membuat fitur tetap bisa diuji end-to-end dari customer hingga admin tanpa harus menyiapkan API terlebih dahulu.

**Script**
“Untuk coming soon, data disimpan di localStorage: role dan order. Struktur order berisi items, total, dan status, sehingga alur customer sampai admin bisa diuji cepat.”

---

## Slide 11 — Mengapa Klik Kartu (Heuristik) untuk Tambah Item?
**Point**
- Menu saat ini masih statis dari `MenuItems`
- Tombol add-to-cart belum disediakan
- Solusi demo: klik kartu untuk menambah qty
- Rencana: refactor agar data menu jadi sumber kebenaran

**Deskripsi (1 paragraf)**
Karena data menu ada di komponen `MenuItems` dan belum disiapkan tombol add-to-cart atau struktur data “produk” yang eksplicit, kami memakai pendekatan heuristik untuk demo. Ke depannya, kami bisa refactor `MenuItems` agar mengekspor data mentah produk sehingga penambahan ke keranjang lebih akurat dan rapi.

**Script**
“Alasan kami pakai klik kartu adalah karena `MenuItems` saat ini masih statis dan belum punya tombol add-to-cart. Untuk demo, kami pakai heuristik, dan nanti bisa di-refactor agar produk yang masuk keranjang benar-benar dari data mentah.”

---

## Slide 12 — Roadmap Perbaikan (Setelah Coming Soon)
**Point**
- Auth/login admin & customer
- API + database
- Tombol add-to-cart yang proper
- Print struk / integrasi kasir fisik

**Deskripsi (1 paragraf)**
Setelah versi coming soon selesai didemokan, rencana pengembangan berikutnya adalah menambahkan autentikasi user yang nyata, migrasi data dari localStorage ke backend + database, dan memperbaiki flow add-to-cart dengan integrasi data produk yang benar. Tahap lanjutan bisa berupa print struk atau integrasi perangkat kasir.

**Script**
“Roadmap berikutnya: tambah autentikasi dan backend, lalu buat tombol add-to-cart yang proper dari data produk. Setelah itu bisa berkembang ke print struk atau integrasi perangkat.”

---

## Slide 13 — Demo Scenario (Cara Presentasi Cepat)
**Point**
1. Login placeholder sebagai Customer
2. Klik 2-3 item menu
3. Atur qty & klik Pesan
4. Pindah role ke Admin dan lihat status berubah

**Deskripsi (1 paragraf)**
Agar demo singkat dan berjalan lancar, skenario presentasi bisa dibuat step-by-step: customer menambahkan beberapa item, mengatur qty dan total, lalu menekan tombol pesan. Admin kemudian membuka halaman admin kasir dan melihat pesanan muncul, lalu mengubah status pesanan sesuai proses kasir.

**Script**
“Untuk demo: customer pilih role, klik beberapa item, atur qty, lalu pesan. Setelah itu pindah ke role admin dan lihat pesanan muncul serta status bisa diubah.”

---

## Slide 14 — Penutup
**Point**
- Kasir sudah bisa simulasi end-to-end
- Admin bisa mengelola status
- Coming soon siap untuk dikembangkan
- Terima kasih

**Deskripsi (1 paragraf)**
Dengan tambahan dua halaman kasir dan role switch placeholder, project ini sudah mampu mensimulasikan alur pemesanan dari customer hingga pengelolaan pesanan oleh admin. Versi ini dibuat fokus ke UX flow agar mudah didemokan, dan siap untuk dikembangkan menjadi kasir real dengan autentikasi dan backend.

**Script**
“Kesimpulannya, fitur kasir sudah bisa mensimulasikan end-to-end process dari customer sampai admin. Versi ini coming soon, dan siap dikembangkan lebih lanjut. Terima kasih.”

---

## Catatan tambahan (opsional untuk kamu modifikasi)
- Jika dosen minta maksimal 10 slide, kamu bisa hapus Slide 8 atau Slide 11.
- Jika diminta lebih spesifik ke code, kamu bisa tambahkan 1 bullet kecil di slide “Data Layer” tentang key localStorage yang dipakai.

