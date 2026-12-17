# Darsa Ulil Albab — Personal Portfolio

Portofolio personal satu halaman untuk Darsa Ulil Albab, Web Developer dan UI/UX Designer. Situs ini dibangun dengan React, TypeScript, Vite, CSS modern, Lucide Icons, dan Simple Icons. Tidak ada backend, autentikasi, database, atau admin dashboard.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Development server memakai port `3000` dan mendengarkan pada `0.0.0.0`. Untuk build produksi:

```bash
npm run typecheck
npm run build
npm run preview
```

## Struktur singkat

- `src/data/portfolio.ts` berisi project, skill, dan item accordion.
- `src/translations/index.ts` berisi dictionary English dan Bahasa Indonesia.
- `src/sections/` berisi Navbar, Hero, About, Skills, Projects, Experience, Education, Achievements, Gallery, Contact, dan Footer.
- `src/components/ImageAccordion.tsx` adalah komponen reusable dengan dua instance dan state independen.
- `src/styles/` berisi design tokens, global CSS, dan komposisi section.
- `public/manus-routes.json`, `robots.txt`, `sitemap.xml`, dan `favicon.svg` adalah aset publik.

## Mengganti placeholder

Foto hero, visual About, visual Gallery, preview project, dan certificate card sengaja dibuat sebagai placeholder yang dilabeli jelas. Ganti isi komponen atau tambahkan aset lokal hanya ketika foto/dokumentasi asli tersedia. Jangan menghapus label placeholder bila aset belum autentik.

Link yang dipakai: GitHub `https://github.com/darsaulil`, Instagram `@tsudartsa_`, Threads `@tsudartsa_`, dan email `ulildrs@gmail.com`. Dokumentasi project dan sertifikat tidak diberi URL rekaan.

## Fitur yang diimplementasikan

Navigasi smooth-scroll dengan active state dan mobile menu; language switcher English/Indonesia; light/dark mode dengan localStorage dan system preference; responsive layout hingga 320px; dua Image Accordion independen yang melebar/menyempit saat click/tap dan mendukung keyboard; scroll reveal ringan; semantic HTML; focus-visible; ARIA; reduced-motion; metadata SEO dasar; serta tautan eksternal autentik.

## Testing report

- `npm install`: PASS, dependency terpasang dan npm melaporkan 0 vulnerability.
- `npm run typecheck`: PASS.
- `npm run build`: PASS, bundle Vite berhasil dibuat di `dist/`.
- HTTP Preview: PASS, halaman `/` merespons 200; `manus-routes.json` valid; favicon dan robots.txt merespons 200.
- Browser visual: PASS pada 320×800, 375×812, 768×900, 1024×900, dan 1440×900. Nama `darsaulilalbab` tetap terbaca, tagline tampil tepat di bawahnya, dan tidak terlihat horizontal overflow pada screenshot yang diperiksa.
- Language/theme: PASS, klik language switcher mengubah seluruh copy ke Bahasa Indonesia; klik theme switcher mengubah ke dark mode. Browser console mengonfirmasi preference tersimpan sebagai `darsa-language` dan `darsa-theme`.
- Accordion: PASS, klik item kedua About membuat state `[false,true,false]` dengan flex aktif `4 1 0px`; klik item kedua Gallery membuat state `[false,true,false,false]`; hover pada panel Gallery juga mengubah panel aktif dan membuat panel target melebar. Kedua kelompok tetap independen.
- Link demo/personal: PASS, link personal exact untuk GitHub, Instagram, Threads, dan email terdeteksi pada DOM/source; link demo yang diberikan dan GitHub profile merespons HTTP 200 saat diperiksa. Email memakai `mailto:`.
- Reduced motion: PASS secara implementasi, stylesheet memiliki `@media (prefers-reduced-motion: reduce)` yang memangkas transition, animation, dan smooth scroll. Media query browser saat verifikasi bernilai false.
- Publish/deploy: TIDAK dilakukan sesuai instruksi. Checkpoint remote hanya untuk backup source code.

## Catatan

Canonical URL absolut tidak ditebak karena domain publik belum diberikan. Sitemap berisi route `/` dan dapat diperbarui bila origin publik resmi sudah tersedia.
