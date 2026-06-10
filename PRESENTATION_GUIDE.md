# Panduan Presentasi Website Warung Serasa

## SLIDE 1: JUDUL DAN PENGENALAN

### Konten Slide
- **Judul Besar:** "Website Warung Serasa"
- **Subtitle:** "Solusi Digital untuk UMKM Kuliner Lokal"
- **Anggota Kelompok:** [Nama 1, Nama 2, Nama 3, Nama 4]
- **Kelas & Dosen:** [Nama Kelas, Nama Dosen]
- **Elemen Visual:** Logo Warung Serasa di tengah atau samping

### Penjelasan
Website Warung Serasa adalah proyek pengembangan aplikasi web untuk membantu UMKM kuliner lokal di Purwokerto meningkatkan kehadiran digital mereka. Warung Serasa adalah warung makanan sederhana yang menyajikan hidangan nusantara seperti ayam goreng, ayam geprek, dan berbagai lauk khas warung dengan harga bersahabat. Melalui website ini, kami bertujuan untuk menampilkan menu, harga, cerita warung, dan informasi kontak kepada calon pelanggan secara modern namun tetap sederhana dan mudah diakses dari berbagai perangkat.

### Gambar/Screenshot yang Dibutuhkan
- Logo Warung Serasa (sudah ada di `src/assets/images/logo.png`)

---

## SLIDE 2: LATAR BELAKANG DAN KONTEKS UMKM

### Konten Slide
- **Permasalahan:** "Warung Serasa belum memiliki kehadiran online yang memadai"
- **Target Pasar:** Mahasiswa, masyarakat lokal, keluarga
- **Peluang:** Banyak pencarian kuliner lokal dari smartphone
- **Solusi:** Website responsif dan mudah digunakan

### Penjelasan
Warung Serasa adalah bisnis kuliner sederhana yang sudah dikenal di lingkungan Purwokerto, namun belum memiliki website resmi untuk mempromosikan produknya. Sebagian besar calon pelanggan mencari informasi restoran melalui internet atau media sosial, sehingga kehadiran online menjadi kunci penting. Mayoritas target pasar Warung Serasa adalah mahasiswa dan masyarakat urban yang terbiasa memesan atau mencari informasi makanan melalui smartphone. Dengan membuat website yang responsif dan user-friendly, kami membantu Warung Serasa menjangkau lebih banyak calon pelanggan dan memberikan informasi menu serta harga dengan jelas dan mudah diakses.

### Gambar/Screenshot yang Dibutuhkan
- Screenshot lokasi Warung Serasa di Google Maps (optional)
- Statistik penggunaan internet di Indonesia (opsional dari data external)

---

## SLIDE 3: TUJUAN DAN OBJEKTIF PROYEK

### Konten Slide
- **Tujuan Utama:** Membuat website promosi modern untuk Warung Serasa
- **Objektif Spesifik:**
  - Menampilkan menu lengkap dengan kategori dan harga
  - Menceritakan kisah dan keunggulan Warung Serasa
  - Menyediakan informasi kontak dan lokasi
  - Memastikan tampilan responsif di desktop dan mobile

### Penjelasan
Tujuan utama proyek ini adalah mengembangkan website yang berfungsi sebagai platform promosi digital untuk Warung Serasa. Secara spesifik, website harus mampu menampilkan semua menu makanan dengan kategori yang jelas (makanan, lauk, cemilan, minuman), harga yang transparan, serta fitur khusus untuk menu hemat yang menjadi andalan warung. Selain itu, website juga berfungsi sebagai media storytelling untuk membangun kepercayaan pelanggan dengan menampilkan cerita warung, keunggulan, dan testimoni kepuasan pelanggan. Website juga harus menyediakan informasi kontak lengkap, lokasi, jam operasional, dan link ke media sosial agar pelanggan dapat dengan mudah menghubungi atau mengunjungi warung.

### Gambar/Screenshot yang Dibutuhkan
- (Tidak ada screenshot spesifik, slide ini informatif)

---

## SLIDE 4: TEKNOLOGI DAN TECH STACK

### Konten Slide
- **Frontend Framework:** React + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + Custom CSS
- **Routing:** React Router
- **Animasi:** AOS (Animate On Scroll)
- **UI Components:** Component library terpisah (Card, Button, Tooltip, dll)

### Penjelasan
Untuk membangun website yang cepat, modern, dan mudah dimaintain, kami memilih React sebagai frontend framework dengan TypeScript untuk meningkatkan keamanan dan kualitas kode. Vite dipilih sebagai build tool karena memberikan development server yang sangat cepat dan bundling yang optimal. Tailwind CSS digunakan untuk styling yang utility-first, memudahkan pengembangan UI yang konsisten dan responsif. React Router menangani navigasi antar halaman dan smooth scrolling ke berbagai section, sementara AOS library memberikan efek animasi yang elegan saat pengguna scroll halaman. Kami juga mengembangkan component library reuseable seperti Card, Button, dan Tooltip untuk memastikan konsistensi desain di seluruh halaman dan memudahkan perubahan di masa depan.

### Gambar/Screenshot yang Dibutuhkan
- Diagram tech stack (React → Vite → Tailwind → AOS)
- Logo masing-masing teknologi

---

## SLIDE 5: FITUR UTAMA WEBSITE

### Konten Slide
- **Halaman Home:**
  - Hero banner dengan CTA
  - Seksi "About Warung Serasa" dengan gambar dan statistik
  - Seksi "Menu Hemat" (3 paket unggulan)
  - Footer dengan sosial media dan kontak
- **Halaman Menu:** Daftar lengkap menu dengan kartu (card) untuk setiap item
- **Fitur Teknis:**
  - Lazy loading untuk performa optimal
  - Skeleton loading screen sebagai fallback
  - Animasi smooth scroll dan scroll-triggered animations
  - Mobile-responsive design

### Penjelasan
Website terdiri dari dua halaman utama: halaman home dan halaman menu. Halaman home berfungsi sebagai landing page dengan visual menarik (hero banner), cerita singkat tentang warung, dan showcase 3 menu hemat terpopuler. Halaman menu menampilkan daftar lengkap semua item menu dalam bentuk kartu grid yang responsif, dengan informasi kategori, harga, dan deskripsi singkat. Website mengimplementasikan lazy loading dan skeleton screen untuk memastikan loading cepat meski ada banyak gambar, sehingga pengalaman pengguna tetap smooth. Seluruh halaman didesain responsif menggunakan Tailwind CSS dan mobile-first approach, artinya website terlihat sempurna di smartphone, tablet, maupun desktop. Animasi subtle menggunakan library AOS menambah kesan profesional tanpa berlebihan.

### Gambar/Screenshot yang Dibutuhkan
- Screenshot halaman home (full page or layered sections: hero, about, menu hemat, footer)
- Screenshot halaman menu (menampilkan grid kartu menu)
- Screenshot halaman menu di mobile (untuk menunjukkan responsiveness)

---

## SLIDE 6: STRUKTUR FOLDER DAN KOMPONEN

### Konten Slide
- **Struktur Direktori:**
  ```
  src/
  ├── pages/
  │   ├── Index.tsx (Homepage)
  │   ├── Menu.tsx (Menu page)
  │   └── NotFound.tsx
  ├── components/
  │   ├── Header.tsx
  │   ├── Hero.tsx
  │   ├── About.tsx
  │   ├── Chefs.tsx (Menu hemat)
  │   ├── MenuItems.tsx
  │   ├── Footer.tsx
  │   ├── LoadingScreen.tsx
  │   ├── ErrorBoundary.tsx
  │   └── Skeleton*.tsx
  └── ui/ (Reuseable UI components)
  ```
- **Komponen Utama:** Header (navigasi), Hero, About, Chefs (menu hemat), MenuItems, Footer

### Penjelasan
Struktur proyek kami mengikuti best practice React dengan memisahkan pages (halaman utuh) dan components (bagian-bagian kecil yang reuseable). Folder pages berisi Index.tsx untuk homepage dan Menu.tsx untuk halaman menu terpisah. Folder components berisi semua komponen UI yang diperlukan seperti Header dengan navigasi responsif, Hero section untuk visual utama, About untuk storytelling, Chefs untuk showcase menu hemat, MenuItems untuk daftar menu lengkap, Footer dengan informasi kontak dan sosial media, serta beberapa komponen utility seperti LoadingScreen dan ErrorBoundary. Folder ui/ berisi komponen UI primitif yang reuseable seperti Card, Button, Tooltip yang bisa dipakai di berbagai tempat. Struktur ini memudahkan maintenance, pengembangan fitur baru, dan kolaborasi tim karena masing-masing komponen memiliki tanggung jawab yang jelas.

### Gambar/Screenshot yang Dibutuhkan
- Screenshot atau diagram folder structure di VS Code
- Screenshot satu file komponen (misal Header.tsx) untuk menunjukkan kode

---

## SLIDE 7: MENGAPA MEMILIH WARUNG SERASA?

### Konten Slide
- **Konsep Bisnis:** Warung pinggir jalan, sederhana, nyaman
- **Target Pasar:** Jelas dan relevan (mahasiswa, masyarakat lokal)
- **Menu:** Populer dan mudah dipromosikan (ayam goreng, geprek, lele)
- **Potensi Pertumbuhan:** Sudah dikenal lokal, tinggal perluas jangkauan digital
- **Kepraktisan:** Cocok sebagai studi kasus UMKM sederhana

### Penjelasan
Kami memilih Warung Serasa sebagai studi kasus karena konsepnya yang sederhana dan relevan untuk UMKM lokal. Warung ini sudah memiliki brand identity yang kuat (warung warung pinggir jalan dengan suasana santai), menu yang populer dan mudah dipromosikan (ayam goreng, ayam geprek, lele goreng), serta target pasar yang jelas yaitu mahasiswa, keluarga, dan masyarakat urban. Pemilihan ini juga praktis dari sisi pengembangan karena tidak memerlukan fitur kompleks seperti sistem reservasi atau payment gateway tingkat enterprise, namun tetap memberikan showcase yang baik untuk portfolio dan demonstrasi kemampuan web development. Warung Serasa sudah memiliki pelanggan setia lokal, sehingga website ini bukan sekadar teori akademik tetapi punya potensi nyata untuk meningkatkan penjualan dan jangkauan bisnisnya ke pelanggan baru yang mencari melalui internet.

### Gambar/Screenshot yang Dibutuhkan
- Foto Warung Serasa atau interior warung (jika ada)
- Screenshot Google Maps lokasi Warung Serasa
- Kolase beberapa menu populer (ayam goreng, geprek, lele)

---

## SLIDE 8: KELEBIHAN PROYEK

### Konten Slide
- ✅ **UI/UX yang Bersih dan Modern:** Desain minimalis namun profesional
- ✅ **Fully Responsive:** Sempurna di desktop, tablet, dan mobile
- ✅ **Data Terpusat:** Menu data dalam satu file, mudah diubah
- ✅ **Performance Optimal:** Lazy loading dan code splitting
- ✅ **Animasi dan Interaktivitas:** Smooth scroll dan hover effects
- ✅ **Accessibility:** Semantik HTML yang baik
- ✅ **Branding yang Kuat:** Logo, warna, dan font konsisten

### Penjelasan
Website Warung Serasa memiliki beberapa keunggulan signifikan dalam eksekusi dan design. Pertama, tampilan UI/UX dirancang dengan prinsip minimalis yang elegant namun tetap professional dan mudah digunakan, cocok untuk target pasar yang heterogen. Kedua, website fully responsive menggunakan Tailwind CSS dan mobile-first approach, sehingga tampilan sempurna di semua ukuran layar dari smartphone hingga desktop. Ketiga, data menu disimpan dalam file JavaScript yang terpusat (const MENU_ITEMS), memudahkan owner warung atau developer untuk mengubah menu dan harga tanpa perlu edit HTML. Keempat, implementasi lazy loading dan skeleton screen memastikan performa loading yang cepat meski ada banyak gambar. Kelima, animasi subtle menggunakan AOS memberikan feel yang lebih hidup. Keenam, kami perhatikan semantic HTML dan accessibility untuk memastikan website bisa diakses semua orang termasuk pengguna dengan kebutuhan khusus. Terakhir, branding konsisten dengan logo, color palette, dan typography yang dipilih dengan cermat untuk mencerminkan identitas Warung Serasa.

### Gambar/Screenshot yang Dibutuhkan
- Screenshot halaman home menunjukkan desain bersih
- Screenshot responsive di mobile (side-by-side mobile vs desktop)
- Screenshot menu card dengan hover effect
- Screenshot footer dengan social media links

---

## SLIDE 9: KEKURANGAN DAN BATASAN PROYEK

### Konten Slide
- ⚠️ **Menu Masih Hard-Coded:** Data menu tersimpan dalam array JavaScript, bukan database
- ⚠️ **Tidak Ada Backend:** Hanya frontend, belum terkoneksi dengan server backend
- ⚠️ **Tidak Ada Form Kontak Aktif:** Form contact belum terhubung dengan email/database
- ⚠️ **Tidak Ada Fitur Pesanan:** Belum ada sistem order online atau cart
- ⚠️ **Peta Belum Interaktif:** Hanya link ke Google Maps, belum embedded map
- ⚠️ **Tidak Ada Admin Panel:** Belum ada dashboard untuk owner update menu
- ⚠️ **Belum Ada Search/Filter:** Menu tidak bisa dicari atau difilter

### Penjelasan
Meskipun website sudah berfungsi baik sebagai halaman promosi, masih ada beberapa keterbatasan yang perlu diperhatikan. Pertama, semua data menu tersimpan dalam array JavaScript yang hard-coded, artinya untuk mengubah menu harus edit file source code. Kedua, website masih frontend-only tanpa backend server, sehingga tidak bisa menyimpan data dinamis atau transaksi. Ketiga, form kontak dan formulir lainnya belum terhubung ke email atau database, sehingga hanya tampilan saja. Keempat, website belum memiliki sistem order online atau shopping cart, jadi pelanggan masih harus menghubungi via WhatsApp atau datang langsung. Kelima, peta lokasi hanya berupa link ke Google Maps, belum embedded map interaktif di website. Keenam, tidak ada dashboard admin untuk owner warung update menu dan harga secara mandiri. Ketujuh, belum ada fitur search atau filter menu berdasarkan kategori atau harga, sehingga user harus scroll untuk menemukan item tertentu. Batasan-batasan ini dipilih secara sengaja karena timeline dan scope proyek, namun bisa dikembangkan di fase berikutnya.

### Gambar/Screenshot yang Dibutuhkan
- (Tidak ada screenshot spesifik, slide ini informatif tentang batasan)

---

## SLIDE 10: PENGEMBANGAN LANJUTAN (FUTURE ROADMAP)

### Konten Slide
- 🔮 **Phase 1 (Backend):** Tambah Node.js/Express backend dengan MongoDB/PostgreSQL
- 🔮 **Phase 2 (Admin Panel):** Dashboard admin untuk update menu, harga, kategori
- 🔮 **Phase 3 (Ordering):** Sistem order online, shopping cart, payment gateway
- 🔮 **Phase 4 (Features):** Search/filter menu, review pelanggan, maps embed
- 🔮 **Phase 5 (Advanced):** Mobile app, push notification, loyalty program

### Penjelasan
Untuk meningkatkan fungsionalitas website, kami merencanakan pengembangan lanjutan dalam beberapa phase. Phase 1 fokus pada pengembangan backend menggunakan Node.js dan Express, serta database seperti MongoDB atau PostgreSQL untuk menyimpan data menu, pelanggan, dan transaksi secara dinamis. Phase 2 akan menambahkan dashboard admin yang user-friendly sehingga owner warung dapat update menu, harga, dan kategori tanpa perlu bantuan developer. Phase 3 adalah implementasi sistem order online lengkap dengan shopping cart, konfirmasi pesanan, dan integrasi payment gateway seperti Midtrans atau Stripe untuk pembayaran online. Phase 4 menambahkan fitur-fitur user-facing seperti search dan filter menu, sistem rating/review dari pelanggan, dan embedded Google Maps untuk lokasi. Phase 5 yang lebih advanced bisa mencakup mobile app native (iOS/Android), push notification untuk promo, dan loyalty program untuk pelanggan setia. Roadmap ini dirancang progresif sehingga website dapat terus berkembang sesuai kebutuhan bisnis Warung Serasa.

### Gambar/Screenshot yang Dibutuhkan
- Diagram timeline atau flowchart pengembangan phase-by-phase
- Mockup dashboard admin (optional, bisa digambar/design sendiri)

---

## SLIDE 11: KESIMPULAN DAN DAMPAK

### Konten Slide
- **Kesimpulan:** Website Warung Serasa berhasil menggabungkan teknologi modern dengan kebutuhan UMKM sederhana
- **Dampak Bisnis:** Meningkatkan visibilitas online, mempermudah calon pelanggan mencari informasi
- **Dampak Akademik:** Portfolio proyek web development yang solid untuk portfolio karir
- **Pesan Utama:** UMKM lokal juga bisa memanfaatkan teknologi digital untuk bertumbuh

### Penjelasan
Website Warung Serasa adalah hasil karya yang menggabungkan best practice web development dengan pemahaman mendalam tentang kebutuhan bisnis UMKM lokal. Melalui website ini, Warung Serasa mendapatkan kehadiran digital yang profesional tanpa perlu investasi besar, sehingga lebih mudah dijangkau calon pelanggan yang mencari kuliner lokal melalui internet. Dari sisi bisnis, website ini meningkatkan visibilitas online, membuat informasi menu dan harga lebih transparan, serta mempermudah pelanggan untuk menghubungi dan menemukan lokasi warung. Dari sisi akademik, proyek ini memberikan portfolio yang solid yang menunjukkan kemampuan menganalisis kebutuhan, merancang arsitektur, mengimplementasikan teknologi modern, dan mengevaluasi kualitas produk. Pesan utama yang ingin kami sampaikan adalah bahwa UMKM lokal tidak perlu takut atau merasa tertinggal dari kompetitor, karena dengan bantuan developer yang paham kebutuhan bisnis, mereka bisa memanfaatkan teknologi digital untuk berkembang dan bertahan di era digital ini.

### Gambar/Screenshot yang Dibutuhkan
- Screenshot homepage full page sebagai showcase akhir
- Foto bersama anggota kelompok (jika ada)

---

## SLIDE 12: TERIMA KASIH & Q&A

### Konten Slide
- "Terima Kasih!"
- "Apakah ada pertanyaan?"
- Contact: [Email / WhatsApp / Link GitHub]
- GitHub Repository: [Link ke repo]

### Penjelasan
Slide penutup untuk memberikan kesempatan kepada audience untuk bertanya-tanya dan memberikan feedback. Semua informasi kontak dan link resources harus tersedia agar audience bisa follow-up, melihat source code, atau memberikan saran untuk pengembangan lebih lanjut.

### Gambar/Screenshot yang Dibutuhkan
- Logo Warung Serasa atau foto kelompok
- QR code ke GitHub repo (optional)

---

---

# SCRIPT PRESENTASI LENGKAP

## PEMBAGIAN TUGAS PRESENTER
- **Speaker A:** Membuka + Latar Belakang + Teknologi
- **Speaker B:** Fitur + Struktur + Kelebihan  
- **Speaker C:** Kekurangan + Pengembangan + Kesimpulan

---

## OPENING (Speaker A)

**[Durasi: ~1-2 menit]**

"Selamat siang, kami adalah kelompok [X] dari kelas [Nama Kelas] dengan dosen [Nama Dosen]. Hari ini kami akan mempresentasikan proyek website yang kami kembangkan untuk Warung Serasa, sebuah UMKM kuliner lokal di Purwokerto. Warung ini dikenal dengan menu andalan seperti ayam goreng, ayam geprek, dan berbagai lauk khas warung dengan harga yang sangat terjangkau.

Proyek ini lahir dari observasi sederhana: banyak UMKM kuliner lokal yang sudah terkenal dan punya pelanggan setia, namun belum memiliki kehadiran digital yang memadai. Kami percaya bahwa teknologi web development bisa membantu warung semacam ini menjangkau lebih banyak pelanggan dan meningkatkan penjualan mereka. Oleh karena itu, kami memutuskan untuk membuat website promosi yang tidak hanya berfungsi baik secara teknis, tapi juga sesuai dengan karakter dan budget UMKM sederhana.

Mari kita mulai perjalanan presentasi ini dengan melihat latar belakang dan konteks bisnis dari Warung Serasa."

---

## SLIDE 2: LATAR BELAKANG (Speaker A)

**[Durasi: ~2 menit]**

"Warung Serasa adalah warung makan sederhana yang sudah beroperasi bertahun-tahun di Purwokerto dan punya basis pelanggan yang loyal, terutama dari kalangan mahasiswa dan masyarakat urban. Namun, saat ini Warung Serasa belum memiliki website resmi. Ketika calon pelanggan mencari 'Warung Serasa' atau 'warung makan murah Purwokerto' di Google atau Instagram, mereka hanya menemukan informasi yang terserak di berbagai platform media sosial atau ulasan orang lain, tanpa ada sumber informasi resmi yang terpercaya dan lengkap.

Data menunjukkan bahwa mayoritas target pasar Warung Serasa adalah millennials dan Gen Z yang selalu online di smartphone. Mereka terbiasa mencari informasi restoran atau warung melalui internet sebelum berkunjung. Dari sisi bisnis, kehadiran digital yang baik bisa meningkatkan brand awareness, memudahkan pelanggan baru untuk menemukan warung, dan secara tidak langsung meningkatkan penjualan.

Oleh karena itu, kami membuat website Warung Serasa sebagai solusi promosi digital yang modern namun tetap sederhana, sesuai dengan karakteristik UMKM lokal. Website ini bukan hanya tampilan indah, tapi juga harus praktis digunakan oleh owner warung dan mudah dipahami oleh pelanggan dari berbagai latar belakang teknologi."

---

## SLIDE 3: TUJUAN & OBJEKTIF (Speaker A)

**[Durasi: ~1-2 menit]**

"Secara garis besar, tujuan proyek ini ada tiga pilar utama. Pertama, membuat website yang berfungsi sebagai katalog menu digital, menampilkan semua menu Warung Serasa dengan kategori yang jelas, harga yang transparan, dan deskripsi yang menarik. Kategori menu kami bagi menjadi empat: Paket Hemat, Makanan (nasi dan hidangan utama), Lauk (protein dan sayuran), dan Minuman.

Kedua, website harus berfungsi sebagai platform storytelling dan branding. Kami tidak hanya menampilkan menu dan harga, tapi juga menceritakan kisah Warung Serasa, keunggulannya, dan mengapa pelanggan sebaiknya memilih warung ini dibanding kompetitor lain. Sehingga calon pelanggan tidak hanya tahu apa yang dijual, tapi juga percaya dan engage dengan brand Warung Serasa.

Ketiga, website harus menyediakan informasi praktis yang dibutuhkan pelanggan seperti jam operasional, lokasi, nomor telepon atau WhatsApp, media sosial, dan informasi kontak lainnya. Dengan begini, pelanggan bisa dengan mudah menghubungi atau mengunjungi warung.

Terakhir, semua ini harus berjalan di desktop dan smartphone dengan tampilan yang menyenangkan dan mudah digunakan. Tidak ada gunanya website yang bagus jika hanya bisa dibuka sempurna di laptop, karena mayoritas pelanggan akan mengakses dari smartphone."

---

## SLIDE 4: TEKNOLOGI (Speaker A)

**[Durasi: ~2-3 menit]**

"Sekarang mari kita bahas pilihan teknologi yang kami gunakan. Untuk membangun website modern yang cepat dan mudah dimaintain, kami memilih React sebagai frontend framework. React memungkinkan kami untuk membuat komponen UI yang reuseable dan modular, sehingga jika ada perubahan desain atau fitur, kami bisa update cukup satu tempat dan otomatis teraplikasi ke seluruh website.

Kami juga menggunakan TypeScript, bukan plain JavaScript. TypeScript menambahkan type safety ke kode kami, artinya banyak bug yang bisa terdeteksi di saat development, bukan di production. Ini sangat penting untuk menjamin kualitas kode.

Untuk build tooling, kami pilih Vite. Dibanding Webpack yang tradisional, Vite memberikan development server yang sangat cepat dan bundling yang optimal. Jadi saat kami sedang develop, reload halamannya hanya butuh beberapa millisecond.

Untuk styling, kami gunakan Tailwind CSS yang utility-first. Dengan Tailwind, kami bisa membuat UI yang konsisten dengan menulis class utility langsung di JSX, tanpa perlu file CSS terpisah yang besar dan complicated. Kombinasi Tailwind dan media queries memastikan website responsive di semua ukuran layar.

Untuk navigasi antar halaman, kami gunakan React Router yang memungkinkan smooth navigation dan route management yang baik. Untuk animasi, kami gunakan AOS (Animate On Scroll) library yang memberikan efek animasi elegant saat user scroll halaman.

Terakhir, kami juga develop component library reuseable seperti Card, Button, Tooltip, Toast notification, dan lainnya. Ini memastikan konsistensi desain di seluruh aplikasi dan memudahkan perubahan di masa depan."

---

## SLIDE 5: FITUR UTAMA (Speaker B)

**[Durasi: ~3 menit]**

"Sekarang mari kita lihat fitur-fitur utama website Warung Serasa. Website terdiri dari dua halaman utama: halaman home dan halaman menu.

Halaman home adalah landing page pertama yang dilihat visitor. Halaman ini dibagi menjadi beberapa section:
- Hero section: Gambar latar belakang yang menarik dengan teks sambutan dan tombol CTA
- About section: Cerita Warung Serasa, keunggulannya, dan beberapa statistik menarik
- Menu Hemat section: Showcase 3 menu paket hemat yang paling populer
- Footer: Informasi kontak, media sosial, dan jam operasional

Halaman menu adalah halaman terpisah yang menampilkan daftar lengkap semua item menu. Menu ditampilkan dalam bentuk kartu grid yang responsif. Setiap kartu menampilkan foto item, nama, kategori, harga, dan deskripsi singkat. Kartu-kartu ini juga punya hover effect yang subtle saat user hover cursor, menambah interaktivitas.

Dari sisi teknis, website mengimplementasikan beberapa fitur performa yang penting. Pertama, lazy loading: gambar tidak semua di-load saat halaman dibuka, hanya yang terlihat di viewport saja. Ini sangat penting karena halaman menu punya banyak gambar. Kedua, skeleton loading screen: saat component masih loading, kami tampilkan skeleton placeholder sehingga user tahu bahwa konten sedang di-load, bukan error atau blank page. Ketiga, code splitting: halaman home dan halaman menu di-load secara terpisah, jadi initial load lebih cepat. Keempat, animasi smooth scroll dan scroll-triggered animations yang memberikan feel lebih hidup tanpa berlebihan.

Dari sisi design, semua halaman mengikur mobile-first responsive approach. Artinya kami design dulu untuk mobile dengan ukuran kecil, lalu expand ke tablet dan desktop. Ini memastikan bahwa majority user dari smartphone akan mendapatkan pengalaman terbaik."

---

## SLIDE 6: STRUKTUR FOLDER (Speaker B)

**[Durasi: ~2 menit]**

"Mari kita lihat bagaimana code kami terstruktur di folder-folder. Struktur project mengikuti best practice React development.

Pertama, ada folder 'pages' yang berisi halaman-halaman utuh:
- Index.tsx: Homepage yang merangkum Hero, About, Menu Hemat section, dan Footer
- Menu.tsx: Halaman menu terpisah dengan daftar lengkap semua item

Kedua, folder 'components' yang berisi komponen-komponen UI yang reuseable:
- Header.tsx: Navigasi atas dengan responsive mobile menu
- Hero.tsx: Hero section dengan background image dan CTA
- About.tsx: Section tentang Warung Serasa dengan gambar dan statistik
- Chefs.tsx: Section menu hemat (kami namakan 'Chefs' karena naming lama dari template)
- MenuItems.tsx: Komponen yang render daftar lengkap menu dalam bentuk grid kartu
- Footer.tsx: Footer dengan kontak, sosial media, jam operasional
- LoadingScreen.tsx: Full-page loading screen
- ErrorBoundary.tsx: Error handling jika ada error di rendering
- SkeletonXxx.tsx: Skeleton placeholder untuk lazy loading

Ketiga, ada folder 'ui' yang berisi component primitif yang sangat reuseable:
- card.tsx, button.tsx, tooltip.tsx, toast.tsx, toaster.tsx, sonner.tsx

Struktur ini punya beberapa keuntungan. Pertama, separation of concerns: masing-masing komponen punya satu tanggung jawab yang jelas. Kedua, reusability: komponen bisa dipakai di berbagai tempat. Ketiga, maintainability: jika ada bug atau perlu perubahan, kami tahu tepat mencari di mana. Keempat, mudah untuk kolaborasi tim karena struktur yang clear dan konsisten."

---

## SLIDE 7: MENGAPA WARUNG SERASA? (Speaker B)

**[Durasi: ~1-2 menit]**

"Anda mungkin bertanya, kenapa kami pilih Warung Serasa sebagai studi kasus? Ada beberapa alasan.

Pertama, Warung Serasa memiliki konsep bisnis yang sederhana dan relatable. Bukan fine dining atau restoran chain, tapi warung pinggir jalan yang nyaman dengan suasana santai. Ini adalah UMKM yang sesungguhnya, bukan sekadar contoh akademik. Sehingga website yang kami buat tidak hanya sekadar tugas kuliah, tapi punya dampak nyata untuk bisnis Warung Serasa.

Kedua, menu Warung Serasa populer dan mudah dipromosikan: ayam goreng, ayam geprek, lele goreng, berbagai lauk, dan minuman. Menu ini familiar bagi target pasar kami dan mudah di-visualisasikan.

Ketiga, target pasar Warung Serasa jelas dan relevan: mahasiswa, keluarga, masyarakat urban yang terbiasa online. Bukan segmen pasar yang sulit dipahami.

Keempat, dari sisi praktis, konsep Warung Serasa tidak memerlukan fitur kompleks seperti sistem reservasi online atau kitchen management system. Cukup katalog menu, informasi kontak, dan promosi. Ini pas untuk scope proyek semester yang terbatas waktu.

Kelima, Warung Serasa sudah memiliki brand awareness lokal yang kuat. Sehingga website ini bukan membangun brand dari nol, tapi memperluas jangkauan digital dari brand yang sudah ada dan dipercaya pelanggan setia."

---

## SLIDE 8: KELEBIHAN PROYEK (Speaker B)

**[Durasi: ~2 menit]**

"Sekarang mari kita lihat kelebihan proyek yang sudah kami kembangkan. Ini bukan sekadar listing fitur, tapi penjelasan value yang kami berikan.

Pertama, UI/UX yang bersih dan modern. Kami design dengan prinsip minimalis yang elegant: tidak terlalu banyak warna, tidak terlalu banyak efek, tapi tetap menarik dan profesional. Desain ini cocok untuk target pasar yang heterogen, dari anak muda hingga orang tua.

Kedua, fully responsive design. Website kami test dan berfungsi sempurna di smartphone (kecil), tablet (medium), dan desktop (besar). Tidak ada konten yang hilang atau layout yang berantakan saat buka di berbagai ukuran layar.

Ketiga, data terpusat. Semua menu data disimpan dalam satu file JavaScript (const MENU_ITEMS). Jadi kalau owner warung mau update menu atau harga, cukup edit satu file, tidak perlu edit HTML di berbagai tempat.

Keempat, performance optimal. Dengan implementasi lazy loading dan skeleton screen, loading website sangat cepat meski ada banyak gambar. Kami juga optimize bundle size dengan code splitting.

Kelima, animasi dan interaktivitas yang menarik. Hover effect di kartu menu, smooth scroll saat klik navigasi, dan scroll-triggered animations yang membuat halaman terasa lebih hidup.

Keenam, accessibility diperhatikan. Kami gunakan semantic HTML tags yang benar sehingga website bisa diakses tidak hanya visual user, tapi juga screen reader users dan users dengan kebutuhan khusus lainnya.

Ketujuh, branding yang konsisten. Logo, color palette, typography, dan spacing semuanya dipilih dengan cermat dan konsisten di seluruh halaman. Ini membuat website terasa seperti satu kesatuan yang utuh dan profesional."

---

## SLIDE 9: KEKURANGAN & BATASAN (Speaker C)

**[Durasi: ~2 menit]**

"Sebelum lanjut, kami juga perlu transparan tentang kekurangan dan batasan proyek ini. Ini bukan kegagalan, tapi keputusan sengaja untuk scope yang terbatas.

Pertama, menu masih hard-coded dalam array JavaScript. Ini berarti untuk update menu harus edit file source code. Ideal seharusnya ada database dan admin panel, tapi itu di phase selanjutnya.

Kedua, website masih frontend-only tanpa backend server. Artinya tidak bisa menyimpan data dinamis seperti order, reservation, atau form submission. Semuanya stateless.

Ketiga, form kontak belum aktif. Ada form contact di website, tapi belum terhubung ke email atau database, jadi hanya tampilan saja. Calon pelanggan masih harus hubungi via WhatsApp atau telepon.

Keempat, tidak ada fitur order online atau shopping cart. Website ini promosi dan informasi, bukan e-commerce. Pelanggan masih harus datang langsung atau order via WhatsApp.

Kelima, peta lokasi belum embedded interaktif. Hanya ada link ke Google Maps, bukan embedded map yang bisa berinteraksi di website.

Keenam, tidak ada admin dashboard. Owner warung tidak bisa login dan update menu sendiri, harus minta developer.

Ketujuh, belum ada fitur search atau filter menu. User harus scroll untuk cari item tertentu, tidak bisa langsung search atau filter.

Batasan-batasan ini kami pilih sengaja karena timeline project yang terbatas. Kami fokus pada creating solid foundation terlebih dahulu, dengan fitur core yang berfungsi dengan baik, ketimbang membuat banyak fitur dengan quality yang kurang baik. Fitur-fitur advanced ini akan kami develop di phase berikutnya."

---

## SLIDE 10: PENGEMBANGAN LANJUTAN (Speaker C)

**[Durasi: ~2 menit]**

"Oke, jadi bagaimana roadmap pengembangan website Warung Serasa ke depannya? Kami sudah merancang plan untuk beberapa phase.

Phase 1, kami akan develop backend menggunakan Node.js dan Express, serta database PostgreSQL atau MongoDB. Ini memungkinkan semua data menu, pelanggan, dan transaksi disimpan di server, bukan hard-coded di frontend. Database ini juga akan support fitur-fitur dinamis di phase selanjutnya.

Phase 2, kami akan buat dashboard admin untuk owner warung. Di dashboard ini, owner bisa login, update menu item, ubah harga, tambah kategori baru, tanpa perlu code knowledge. Semua perubahan langsung tersimpan ke database dan terupdate di website.

Phase 3, kami implement sistem order online lengkap. User bisa browse menu, tambah ke keranjang, confirm order, dan checkout via payment gateway seperti Midtrans. Owner akan dapat notifikasi order dan bisa manage order status dari dashboard.

Phase 4, kami tambahkan user-facing features seperti search dan filter menu, sistem rating dan review dari pelanggan, embedded Google Maps, dan mungkin customer loyalty program.

Phase 5 yang lebih advanced, kami bisa develop mobile app native (iOS dan Android) berdasarkan backend yang sudah ada, push notification untuk promo khusus, dan integration dengan delivery platform seperti GrabFood atau GoFood.

Roadmap ini kami design progresif, mulai dari foundation yang solid, lalu expand features secara bertahap seiring dengan kebutuhan bisnis Warung Serasa berkembang."

---

## SLIDE 11: KESIMPULAN (Speaker C)

**[Durasi: ~2 menit]**

"Mari kita simpulkan. Website Warung Serasa adalah hasil kolaborasi yang berhasil menggabungkan dua hal penting: teknologi web development yang modern dan pemahaman mendalam tentang kebutuhan UMKM lokal.

Dari sisi bisnis, website ini memberikan value nyata untuk Warung Serasa. Pertama, meningkatkan visibilitas online dengan having a dedicated website yang bisa di-rank di Google search. Kedua, membuat informasi menu dan harga lebih transparan dan mudah diakses calon pelanggan. Ketiga, menambah touchpoint dengan pelanggan melalui website, bukan hanya fisik warung. Keempat, memberikan wow factor profesional yang membuat Warung Serasa terlihat lebih kredibel dibanding hanya rely on WhatsApp atau media sosial.

Dari sisi akademik, proyek ini adalah portfolio solid yang menunjukkan kemampuan kami. Kami tidak hanya bisa code, tapi juga bisa analyze requirement, design architecture, choose appropriate technology, dan evaluate quality. Semua ini adalah soft skill yang dibutuhkan professional developer.

Pesan utama yang ingin kami sampaikan ke audience adalah: UMKM lokal jangan takut tertinggal di era digital. Dengan bantuan developer yang paham kebutuhan bisnis, UMKM bisa leverage teknologi untuk berkembang, menjangkau customer yang lebih luas, dan compete dengan bisnis yang lebih besar. Website Warung Serasa adalah bukti bahwa ini possible."

---

## CLOSING & Q&A (Speaker A)

**[Durasi: ~1-2 menit]**

"Itu adalah keseluruhan presentasi kami tentang Website Warung Serasa. Kami sudah bahas latar belakang, tujuan, teknologi, fitur, kelebihan, kekurangan, dan roadmap pengembangan.

Terima kasih sudah medengarkan. Kami terbuka untuk saran dan feedback dari dosen dan teman-teman sekalian.

Apakah ada pertanyaan atau ada yang ingin kami jelaskan lebih detail? Silakan."

---

## ANTICIPATION Q&A & JAWABAN SAMPLE

### Q: "Kenapa pilih React? Kenapa tidak Vue atau Angular?"
**A (Speaker A):** "Good question. Kami pilih React karena beberapa alasan: pertama, React punya ecosystem yang besar dan banyak library, jadi kalau kita butuh fitur khusus, biasanya ada library yang ready. Kedua, React very flexible dan tidak opinionated, jadi kami bebas structure project sesuai kebutuhan. Ketiga, React dominan di industri, jadi skills yang kami develop bisa langsung applicable di job market. Vue lebih simple dan enak untuk pemula, tapi React lebih powerful untuk project yang kompleks. Angular punya learning curve yang steep dan overkill untuk project sederhana seperti ini."

### Q: "Bagaimana kalau nanti menu bertambah jadi ribuan, tidak masalah kah?"
**A (Speaker B):** "Very good concern. Dengan current architecture yang hard-coded, jika menu jadi ribuan akan ada issue. Tapi ini exactly why kami plan Phase 1 development dengan backend dan database. Begitu ada database, kita bisa handle unlimited menu dengan pagination atau lazy loading di frontend. Database bisa optimize query jadi tetap cepat meski ada banyak data. Jadi batasan ini adalah intentional dan kami already plan solution-nya untuk phase berikutnya."

### Q: "Apakah website ini SEO-friendly?"
**A (Speaker C):** "Bagus question. Kami sudah implement beberapa SEO best practices: semantic HTML tags, meta tags, descriptive headings, image alt text, dan clean URL structure. Tapi untuk advanced SEO seperti schema markup atau sitemap, belum sempurna. React juga memiliki limitation dengan client-side rendering terkait SEO, tapi bisa di-solve dengan Server-Side Rendering (SSR) atau Static Site Generation (SSG) di development phase berikutnya. Tapi dari apa yang ada saat ini, website sudah SEO-friendly cukup untuk basic level."

### Q: "Berapa cost untuk develop website seperti ini di industri?"
**A (Speaker A):** "Estimasi kalau di industry berkisar 2-5 juta untuk website sederhana seperti ini, tergantung developer rate dan scope persis. Dengan outsource agency bisa lebih mahal 10-15 juta. Tapi karena kami develop sebagai akademik project dengan contribution dari 4 orang, cost-nya jauh lebih murah. Ini juga reason kenapa UMKM perlu consider invest di website, karena ROI-nya bisa sangat baik jika bisa drive more customers."

### Q: "Apakah ada plan untuk monetize website ini atau itu purely untuk Warung Serasa?"
**A (Speaker B):** "Right now, website ini adalah specifically untuk Warung Serasa, bukan general platform. Tapi kalau mau future, kami bisa scalable architecture sehingga bisa become platform untuk multiple warung atau restoran. Tapi saat ini focus-nya adalah deliver value untuk satu client yaitu Warung Serasa terlebih dahulu, prove the concept work, dan after itu kalau ada demand baru, bisa expand."

---

## TIPS SAAT PRESENTASI

1. **Kasih jeda** antara speaker: Kalau berganti speaker, kasih 5-10 detik jeda supaya audience bisa adaptasi dengan voice dan pace yang baru.

2. **Maintain eye contact:** Jangan hanya baca slide. Lihat ke audience untuk engage mereka.

3. **Gunakan pointer atau cursor:** Saat explain sesuatu di slide, pointing ke elemen yang relevant supaya audience fokus ke yang benar.

4. **Voice modulation:** Jangan monotone. Sesuaikan volume dan speed berdasarkan importance dari content. Technical parts bisa lebih detail, tapi intro/closing bisa lebih casual.

5. **Show enthusiasm:** Team work keras untuk project ini, jadi kasitau dalam tone bahwa kalian proud dengan hasilnya.

6. **Time management:** Setiap presenter sebaiknya strict dengan time allocation mereka. Jangan sampai satu orang dominasi dan time habis untuk Q&A.

7. **Prep backup answers:** Anticipate likely questions dan prepare jawaban yang clear. Jangan "Ummm..." atau terlalu lama mikir.

8. **Have a backup plan:** Kalau projector error atau slide tidak bisa dibuka, sediakan print-out atau backup device.

---

**END OF PRESENTATION GUIDE**

Semoga panduan ini membantu presentasi kalian lancar dan impressive! Good luck! 🚀
