# Validation report

Validasi awal dilakukan pada 12 November 2026 dan verifikasi revisi desain dilanjutkan pada 14 November 2026 terhadap Preview port 3000.

## Lulus

`npm install`, `npm run typecheck`, dan `npm run build` berhasil. Route `/`, route manifest, favicon, dan robots.txt merespons HTTP 200. Screenshot revisi berhasil diambil pada viewport 320×800, 375×812, 768×900, 1024×900, dan 1440×900. Nama lowercase `darsaulilalbab` terbaca pada Hero dan Navbar; tagline `Designing the space between an idea and its interface.` tampil tepat di bawah headline pada seluruh breakpoint yang diperiksa tanpa horizontal overflow.

Navbar dan seluruh section tetap tersedia, termasuk Education, Achievements, Gallery, dan Contact. Mobile navigation tetap memiliki menu toggle. Poppins digunakan untuk body, navigasi, informasi, dan wordmark; Cormorant Garamond dipakai selektif untuk tagline dan judul section editorial.

About accordion dan Gallery accordion memiliki state terpisah. Klik panel Gallery `Shape` mengubah state sehingga panel tersebut menjadi `[false,true,false,false]` dengan `flex: 4 1 0px`. Hover panel `Reflect` kemudian mengubah state menjadi `[false,false,true,false]` dengan `flex: 4 1 0px`; panel lain kembali `flex: 1 1 0px`. Ini membuktikan hover desktop bekerja, sementara click/tap tetap bekerja. Placeholder diberi label eksplisit.

Language switcher mengubah copy semua section ke Bahasa Indonesia tanpa reload. Theme switcher mengubah light/dark tanpa reload. LocalStorage menyimpan `darsa-language` dan `darsa-theme`. Reduced-motion CSS tersedia dan memangkas animation, transition, dan smooth scrolling ketika preference aktif.

Link personal exact untuk GitHub `https://github.com/darsaulil`, Instagram `@tsudartsa_`, Threads `@tsudartsa_`, dan email `mailto:ulildrs@gmail.com` terdeteksi pada source/DOM. Social icons kini memakai glyph GitHub, Instagram, dan Threads dari Simple Icons; email memakai ikon mail. Tidak ada URL rekaan untuk dokumentasi proyek atau sertifikat.

## Quality gates

- `npm run typecheck`: PASS.
- `npm run build`: PASS; bundle Vite berhasil dibuat di `dist/`.
- HTTP Preview: PASS; `/` dan `/manus-routes.json` merespons 200.
- Responsive visual review: PASS pada 320, 375, 768, 1024, dan 1440 px.
- Accordion click/hover: PASS; kedua instance independen dan panel aktif melebar.
- Theme/language/localStorage: PASS pada verifikasi sebelumnya.
- External links and placeholder labeling: PASS pada source/DOM review.
- Publish/deploy: TIDAK dilakukan sesuai instruksi. Checkpoint remote hanya untuk backup source code.

## Batasan

Pengujian manual dengan pembaca layar dan device fisik belum dilakukan. Browser sandbox memeriksa screenshot dan DOM interaction, bukan seluruh kombinasi browser/device.
