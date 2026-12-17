# TODO — Darsa Ulil Albab Personal Portfolio

## 1. Fondasi proyek dan sistem desain
- [x] Proyek berjalan dengan React, TypeScript, Vite, CSS modern, dan dependency minimum.
- [x] Struktur modular memakai komponen, sections, data, translations, hooks, dan styles; konten penting memiliki tipe TypeScript.
- [x] Design tokens memuat navy `#14213D`, cream `#F4EDE0`, deep blue `#263A60`, muted blue `#71819C`, warm beige `#D9D0C1`, dan white `#FFFFFF` untuk light/dark mode.
- [x] `public/manus-routes.json` mendeklarasikan route `/`; favicon, `robots.txt`, `sitemap.xml`, title, description, dan Open Graph metadata tersedia.

## 2. Navigasi dan layout responsif
- [x] Navbar floating memiliki wordmark, Home, About, Skills, Projects, Experience, Education, Achievements, Gallery, Contact, language switcher, theme switcher, smooth scrolling, active section indicator, dan mobile menu.
- [x] Semua section dapat dijangkau melalui navigasi, termasuk Education, Achievements, Gallery, dan Contact; mobile navigation tidak menutupi konten dan menutup setelah navigasi.
- [x] Layout tidak horizontal overflow dan tetap usable pada desktop, tablet, laptop, mobile, serta layar minimum 320px.

## 3. Hero dan About
- [x] Hero memakai asymmetric editorial composition, identitas Darsa, headline `Web Developer | UI/UX Designer`, intro asli, CTA Explore My Work/Get in Touch, social links yang diberikan, placeholder foto berlabel jelas, subtle reveal, dan restrained photo movement.
- [x] About memakai copy pendek/panjang asli, komposisi editorial, dan compact Image Accordion.

## 4. Dua Image Accordion independen
- [x] About accordion dan Gallery accordion adalah dua instance terpisah dengan state aktif independen.
- [x] Pada kedua accordion, item aktif benar-benar melebar dan item nonaktif menyempit dengan transisi width yang halus.
- [x] Klik/tap selalu berfungsi; hover hanya enhancement desktop; keyboard focus/Enter/Space dan ARIA tersedia.
- [x] About accordion compact; Gallery accordion lebih besar dan prominen dengan caption/overlay, cropping natural, dan pilihan gambar berbeda.
- [x] Semua imagery placeholder diberi label jelas sebagai placeholder, bukan foto pribadi atau dokumentasi proyek.

## 5. Skills, projects, experience, education, achievements
- [x] Skills terbagi menjadi Frontend, Backend—Currently Learning, UI/UX & Design, Tools, Soft Skills; tanpa skill percentages, progress bars, fabricated rankings, atau ikon bergerak.
- [x] Empat project menampilkan nama, deskripsi, status, stack, preview placeholder, dan hanya link demo yang disediakan. Dokumentasi yang belum ada tidak diberi URL rekaan dan ditampilkan Coming Soon.
- [x] Experience menampilkan tiga pengalaman organisasi/kegiatan yang diberikan tanpa memosisikannya sebagai professional employment.
- [x] Education menampilkan tiga institusi/periode/deskripsi yang diberikan.
- [x] Achievements menampilkan dua certificate placeholders tanpa issuing institution, number, date, atau verification URL rekaan.

## 6. Bilingual, theme, motion, accessibility
- [x] English menjadi default; Bahasa Indonesia menerjemahkan seluruh section tanpa reload, memakai dictionary terstruktur dan menyimpan pilihan di localStorage.
- [x] Light/dark mode bekerja tanpa reload, memakai localStorage dan system preference fallback; seluruh section, accordion, navbar, image, button, dan footer tetap terbaca.
- [x] Hero reveal, scroll reveal, hover feedback, smooth scrolling, active nav, theme/language transition, dan button feedback diterapkan secara ringan.
- [x] `prefers-reduced-motion` memangkas transition/reveal/parallax; semantic HTML, focus-visible, alt, ARIA, kontras, dan touch targets memadai.

## 7. Kontak dan tautan autentik
- [x] GitHub mengarah ke `https://github.com/darsaulil`; Instagram menampilkan `@tsudartsa_`; Threads menampilkan `@tsudartsa_`; email memakai `mailto:ulildrs@gmail.com`.
- [x] Tidak ada URL rekaan untuk dokumentasi project atau certificate.

## 8. Dokumentasi, quality gates, dan delivery
- [x] README menjelaskan setup `npm install`, `npm run dev`, `npm run build`, struktur, penggantian placeholder, batasan, dan testing report faktual.
- [x] TypeScript diagnostics, typecheck, production build, route manifest HTTP check, link/source review, theme/language/mobile/accordion/reduced-motion review dijalankan dan hasilnya dicatat faktual.
- [x] Tidak publish/deploy; source code disimpan melalui remote checkpoint sebagai backup saja.


## 9. Revisi desain typography, wordmark, interaction, dan social icons
- [x] Hero menampilkan label `WEB / INTERFACE / CURIOSITY`, headline dominan `darsaulilalbab`, tagline asli `Designing the space between an idea and its interface.` tepat di bawah headline dengan ukuran lebih kecil, profesi, lalu deskripsi asli; nama tidak terpotong atau menyebabkan horizontal overflow pada layar kecil.
- [x] Poppins digunakan untuk body, navigasi, informasi, identitas nama, dan wordmark; satu font serif/display ekspresif digunakan secara konsisten dan selektif untuk aksen judul section tanpa dekorasi berlebihan.
- [x] Monogram `DUA` dihapus; Navbar memakai wordmark lowercase `darsaulilalbab` dengan Poppins yang proporsional dan terbaca pada desktop maupun mobile.
- [x] Kedua Image Accordion mengaktifkan panel yang di-hover pada desktop dengan transisi halus; item lain mengecil; click/tap tetap berfungsi; touchscreen/mobile memakai tap/click; keyboard accessibility tetap tersedia; tidak ada layout shift tidak wajar.
- [x] Social icons merepresentasikan GitHub, Instagram, Threads, dan email secara jelas; URL exact yang diberikan dipakai, external link memakai `target="_blank"` dan `rel="noreferrer"`, email memakai `mailto:`.
- [x] Informasi, section, palette, light/dark mode, bilingual support, responsive behavior 320px–desktop, dan batasan no-deploy tetap dipertahankan.
- [x] Verifikasi mencakup typecheck/build, viewport 320/375/768/1024/1440, keterbacaan nama/tagline, wordmark, hover/tap accordion, dan semua social links.
