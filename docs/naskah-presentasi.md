# Naskah presentasi: Multi-zone di Next.js 16

Naskah ini sama dengan catatan pembicara di `presentasi-multizone.pptx`. Perkiraan durasi 12–15 menit, di luar demo dan tanya jawab.

## Slide 1. Multi-zone di Next.js 16

Halo semuanya. Hari ini kita bahas dua hal yang saling berkaitan: kenapa kita naik ke Next.js 16, dan bagaimana memecah satu website besar menjadi beberapa aplikasi kecil dengan multi-zone.

Bayangkan satu domain, misalnya toko.com. Bagi pengunjung, itu satu website. Di belakangnya, tiap menu bisa jadi aplikasi terpisah, dengan tim, repo, dan jadwal rilis sendiri. Kotak berwarna di layar ini adalah aplikasi yang berbeda. Contoh yang sama akan muncul lagi di slide-slide berikutnya.

Semua contoh teknis di presentasi ini diambil dari project demo yang sudah berjalan.

## Slide 2. Next.js 14 sudah tidak didukung, 15 menyusul

Alasan pertama kita upgrade adalah soal dukungan, bukan fitur.

Tim Next.js menjaga tiap versi besar sekitar dua tahun sejak rilis. Next.js 14 sudah keluar dari daftar versi yang didukung. Next.js 15 seharusnya berakhir Oktober 2026, lalu diperpanjang, tapi hanya sampai 31 Januari 2027. Garis tegak di layar adalah posisi kita sekarang, jadi waktunya tinggal sekitar satu bulan.

Next.js 16 adalah versi yang aktif, dan dukungannya diperpanjang sampai akhir 2028. Setelah masa dukungan habis, celah keamanan baru tidak dijamin diperbaiki. Itu risiko utamanya.

Satu hal lagi: Next.js 17 direncanakan awal 2027 dan akan menghapus dukungan webpack. Pindah ke 16 sekarang memberi kita waktu untuk beralih ke Turbopack dengan tenang.

**Sumber**

- <https://nextjs.org/support-policy>
- <https://nextjs.org/blog>

## Slide 3. Lebih cepat, tapi ada yang harus disiapkan

Ini perbandingan versi 15 dan 16.

Perubahan terbesar ada di bundler. Turbopack sekarang jadi bawaan, menggantikan webpack. Menurut tim Next.js, build production 2 sampai 5 kali lebih cepat, dan Fast Refresh hingga 10 kali lebih cepat. Itu angka dari mereka, jadi kita tetap perlu mengukur di project sendiri.

File middleware.ts berganti nama menjadi proxy.ts, supaya jelas bahwa tugasnya di batas jaringan. PPR yang dulu eksperimental sekarang menjadi bagian dari Cache Components.

Di sebelah kanan adalah kekurangannya, atau lebih tepatnya biaya upgrade. Node.js minimal 20.9. Semua cookies, headers, dan params wajib memakai await. Kalau masih punya konfigurasi webpack khusus, build akan gagal sampai kita pindah ke Turbopack atau memakai flag --webpack. Dan proxy.ts tidak mendukung Edge runtime.

Kabar baiknya, sebagian besar perubahan ini bisa dibantu codemod resmi: npx @next/codemod upgrade latest.

**Sumber**

- <https://nextjs.org/blog/next-16>
- <https://nextjs.org/docs/app/guides/upgrading/version-16>

## Slide 4. Enam fitur baru yang paling terasa

Fiturnya banyak, tapi enam ini yang paling terasa sehari-hari.

Satu, Turbopack jadi bawaan. Tidak perlu flag tambahan.  
Dua, Cache Components. Satu halaman bisa punya bagian statis yang langsung tampil dan bagian dinamis yang menyusul. Kita yang menentukan mana yang di-cache lewat "use cache".  
Tiga, proxy.ts. Satu tempat untuk mengatur permintaan sebelum sampai ke halaman. Ini penting untuk multi-zone, nanti kita lihat.  
Empat, React Compiler. Mengurangi render ulang otomatis, jadi useMemo dan useCallback manual berkurang. Fitur ini harus diaktifkan sendiri, dan membuat waktu build lebih lama.  
Lima, navigasi lebih ringan. Layout yang sama cukup diunduh sekali.  
Enam, React 19.2, termasuk View Transitions untuk animasi perpindahan halaman.

Ada juga Next.js DevTools MCP, yang membantu AI assistant membaca error dan log aplikasi kita.

**Sumber**

- <https://nextjs.org/blog/next-16>
- <https://nextjs.org/docs/app/guides/upgrading/version-16>

## Slide 5. Multi-zone: satu domain, banyak aplikasi

Sekarang ke topik utama.

Pengunjung membuka satu domain. Semua permintaan masuk ke satu aplikasi yang kita sebut host. Host melihat alamatnya, lalu meneruskan ke aplikasi yang tepat. Alamat /produk ke zone produk, /stok ke zone stok, dan seterusnya. Alamat di browser tidak pernah berubah, jadi pengunjung tidak tahu ada banyak aplikasi.

Titik yang bergerak di layar menggambarkan permintaan itu.

Tiap zone adalah aplikasi biasa: bisa di-build, dites, dan dirilis sendiri. Kalau zone promo rusak, zone lain tetap jalan.

Sejak versi berapa? Zones sudah ada sejak Next.js 5, tahun 2018, jadi konsepnya bukan barang baru. Sebelum Next.js 15, kadang kita perlu rewrite tambahan untuk file statis, dan sejak 15 itu tidak perlu lagi. App Router dan Pages Router sama-sama bisa.

**Sumber**

- <https://nextjs.org/docs/app/guides/multi-zones>
- <https://nextjs.org/blog/next-5>

## Slide 6. Gabung halaman atau gabung komponen?

Pertanyaan yang pasti muncul: apa bedanya dengan Module Federation?

Multi-zone menggabungkan halaman. Satu halaman penuh milik satu aplikasi, dan penggabungannya terjadi di server.  
Module Federation menggabungkan komponen. Satu halaman bisa berisi potongan dari beberapa aplikasi, dan penggabungannya terjadi di browser.

Akibatnya, pindah antar zone memuat ulang halaman, sedangkan Module Federation bisa mulus. Sebaliknya, di multi-zone tiap aplikasi bebas memakai versi library sendiri, sedangkan di Module Federation versinya harus diselaraskan.

Untuk Next.js ada satu faktor penentu. Multi-zone didukung resmi. Plugin Module Federation untuk Next.js, yaitu nextjs-mf, sudah diumumkan akan dihentikan oleh pembuatnya dan tidak mendukung App Router. Jadi untuk project Next.js baru, multi-zone pilihan yang lebih aman.

Kalau kebutuhannya memang berbagi widget di dalam satu halaman, Module Federation masih relevan, tapi di luar Next.js.

**Sumber**

- <https://nextjs.org/docs/app/guides/multi-zones>
- <https://github.com/module-federation/core/issues/3153>

## Slide 7. Cara pasang: tiga langkah

Pemasangannya lebih sederhana dari yang dibayangkan.

Langkah satu, di aplikasi zone: beri assetPrefix. Ini supaya file JavaScript dan CSS-nya tidak bentrok dengan milik zone lain.

Langkah dua, di host: tambahkan rewrites. Satu untuk alamat halaman, satu untuk turunannya, dan satu untuk file statisnya. Di slide saya singkat supaya mudah dibaca.

Langkah tiga, link antar zone memakai tag `<a>` biasa, bukan `<Link>`. Komponen `<Link>` mencoba memuat halaman tanpa refresh, dan itu tidak bisa dilakukan lintas aplikasi. Di dalam zone yang sama tetap pakai `<Link>`.

Satu catatan kalau zone punya form dengan Server Action: domain utama perlu didaftarkan di serverActions.allowedOrigins.

Setelah ini kita bisa demo langsung dari project.

**Sumber**

- <https://nextjs.org/docs/app/guides/multi-zones>

## Slide 8. Zone hanya menerima permintaan dari host

Secara bawaan multi-zone tidak punya pengaman. Zone adalah aplikasi biasa, jadi kalau alamatnya ketahuan, orang bisa membukanya langsung. Karena itu kita pasang sendiri.

Lihat jalur atas. Pengunjung masuk lewat host. Host menambahkan dua hal: secret khusus zone itu, dan token sesi yang hanya berlaku 60 detik. Zone memeriksa keduanya sebelum menampilkan halaman.

Jalur bawah adalah orang yang mencoba langsung ke zone. Tanpa secret, jawabannya 403.

Empat prinsip yang kita pakai di demo:  
Satu, secret berbeda untuk tiap zone. Kalau satu bocor, yang lain tetap aman.  
Dua, cookie login asli tidak pernah diteruskan ke zone.  
Tiga, sesi dan role tetap dicek di zone, bukan hanya di host.  
Empat, di production, port zone sebaiknya ditutup dari internet.

Risiko yang harus diingat: semua zone berbagi satu domain. Kalau satu zone kena XSS, script-nya bisa bertindak atas nama user di zone lain. Aturan script-src untuk mencegahnya belum terpasang di demo, jadi ini masih pekerjaan rumah sebelum production.

**Sumber**

- Project demo: host_app_router/proxy.ts dan proxy.ts di tiap zone

## Slide 9. Di dalam zone mulus, antar zone muat ulang

Performanya ada plus dan minusnya.

Di dalam satu zone, perpindahan halaman mulus seperti biasa. Antar zone, browser memuat ulang seluruh halaman, termasuk framework-nya. Itu harga dari aplikasi yang berdiri sendiri.

Kelebihannya terasa di sisi developer. Vercel memecah website mereka menjadi microfrontend, dan waktu build preview serta kompilasi lokalnya membaik lebih dari 40 persen. Ukuran halaman juga turun karena kode milik bagian lain tidak ikut terbawa.

Tiga tips supaya perpindahan antar zone tidak terasa:  
Pertama, kelompokkan halaman yang sering dibuka bersama di satu zone. Ini yang paling berpengaruh.  
Kedua, muat halaman zone lain lebih awal saat kursor mendekati menu, memakai Speculation Rules. Vercel juga memakai cara ini. Dukungannya ada di browser berbasis Chromium.  
Ketiga, tempatkan host dan zone di region yang sama, dan sajikan file statis lewat CDN.

Angka untuk project kita sendiri belum diukur.

**Sumber**

- <https://vercel.com/blog/how-vercel-adopted-microfrontends>
- <https://nextjs.org/docs/app/guides/multi-zones>

## Slide 10. Framework lain juga bisa jadi zone

Apakah bisa lintas framework? Bisa, dan ini bukan teori. Tiga tangkapan layar ini dari project demo kita, semuanya dibuka lewat domain yang sama.

Halaman produk memakai Next.js, stok memakai Angular, dan promo memakai Vue dengan Nuxt. Menunya sama, login-nya sama, dan pengunjung tidak bisa membedakannya.

Ini bisa karena host hanya meneruskan permintaan HTTP. Host tidak peduli zone-nya dibuat dengan apa.

Syaratnya cuma empat: semua file berada di bawah satu alamat, bisa memeriksa secret, bisa memverifikasi token sesi, dan memakai link biasa ke zone lain.

Harganya, header, footer, dan logika sesi harus ditulis ulang di tiap framework. Jadi lintas framework cocok untuk migrasi bertahap atau aplikasi lama yang sudah ada, bukan untuk mencampur framework tanpa alasan.

**Sumber**

- Project demo: remote_produk_app, remote_stok_app, remote_promo_app

## Slide 11. Sudah dipakai di Vercel dan Supabase

Siapa yang sudah memakainya? Saya hanya menampilkan dua yang bisa dibuktikan dari sumbernya langsung.

Pertama Vercel, pembuat Next.js. Mereka menulis sendiri bahwa vercel.com dipecah menjadi tiga bagian dengan Multi-Zones: marketing, dokumentasi, dan dashboard. Alasannya, pengguna jarang berpindah di antara ketiganya.

Kedua Supabase. Kode mereka terbuka, jadi bisa dicek. Di aplikasi website utamanya ada rewrites yang meneruskan /dashboard, /docs, /library, dan lainnya ke aplikasi terpisah. Bahkan ada fungsi bernama zoneRewrites.

Perhatikan polanya. Keduanya memecah berdasarkan area yang jarang dibuka bersamaan. Itu petunjuk untuk slide berikutnya.

**Sumber**

- <https://vercel.com/blog/how-vercel-adopted-microfrontends>
- <https://github.com/supabase/supabase/blob/master/apps/www/lib/rewrites.js>

## Slide 12. Kapan sebaiknya pakai multi-zone?

Jadi, kapan kita pakai?

Pakai kalau ada beberapa tim yang ingin rilis tanpa saling menunggu. Kalau area website-nya jelas terpisah, seperti marketing dan dashboard. Kalau build sudah terlalu lama. Atau kalau kita sedang memindahkan aplikasi lama sedikit demi sedikit.

Tunda kalau timnya masih kecil. Kalau pengguna terus bolak-balik antar halaman. Kalau yang dibutuhkan sebenarnya hanya berbagi komponen, karena itu cukup dengan package bersama. Atau kalau kita belum siap merawat banyak deployment.

Saran saya, mulai kecil. Pilih satu area yang paling terpisah, jadikan zone, ukur waktu build dan performanya, baru putuskan lanjut atau tidak. Kalau ternyata tidak cocok, satu zone masih mudah digabungkan kembali.

Terima kasih. Silakan kalau ada pertanyaan.

**Sumber**

- <https://nextjs.org/docs/app/guides/multi-zones>
