import type { Language } from '../types'

export const copy = {
  en: {
    nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', education: 'Education', achievements: 'Achievements', gallery: 'Gallery', contact: 'Contact' },
    hero: { eyebrow: 'Web / Interface / Curiosity', title: 'darsaulilalbab', tagline: 'Designing the space between an idea and its interface.', role: 'Web Developer | UI/UX Designer', intro: "Hi, I'm Darsa — a Web Developer and UI/UX Designer who enjoys exploring technology, designing interfaces, and building digital experiences.", work: 'Explore My Work', contact: 'Get in Touch', placeholder: 'Profile photo placeholder' },
    about: { kicker: '01 — About me', title: 'Learning in public, building with intention.', short: "Hi, I'm Darsa — a Web Developer and UI/UX Designer who enjoys exploring technology, designing interfaces, and building digital experiences. Currently learning, creating, and improving my skills through personal projects and continuous exploration.", long: "I'm a technology enthusiast with a growing passion for web development and UI/UX design. I enjoy turning ideas into digital products, experimenting with new technologies, and finding ways to make digital experiences more useful and engaging.\n\nMy journey also extends beyond technology. Through my experiences in student organizations and leadership roles, I've learned the importance of communication, responsibility, teamwork, and discipline.\n\nI believe that learning is a continuous process, and every project is an opportunity to grow, explore, and create something better.", current: 'Currently learning / creating / improving', gallery: [
      { title: 'A quiet corner', caption: 'Where I slow down and gather my thoughts.' },
      { title: 'In the making', caption: 'Small steps that shape how I work.' },
      { title: 'Things I keep close', caption: 'Familiar pieces of my everyday routine.' },
      { title: 'A moment to pause', caption: 'Taking a breath between the busy parts.' }
    ] },
    skills: { kicker: '02 — Skills', title: 'A working vocabulary, still expanding.', subtitle: 'Tools and practices I use, with room for the next question.' },
    projects: { kicker: '03 — Selected work', title: 'Small systems, real lessons.', subtitle: 'A visual index of completed work and one prototype still in development.', live: 'View live demo', docs: 'Documentation coming soon', placeholder: 'Preview placeholder', captions: ['A practical approach to organizing tasks and staying on track.', 'Exploring how simple technology can support everyday care.', 'A simple web experience built around a coffee shop concept.', 'A small project focused on logic and interaction.'] },
    experience: { kicker: '04 — Experience', title: 'Responsibility leaves a trace.', subtitle: 'Organizational and event experience that shaped how I communicate and coordinate.', items: [{ role: 'Chairman of OSPEN', period: '2025–2026', text: 'Led and coordinated student activities, organized student programs, coordinated students, supported organizational activities, and helped maintain discipline and responsibility.' }, { role: 'Head of Language & Worship Division', period: '2024–2025', text: 'Supported Arabic and English language practice, supervised discipline in daily worship, and helped coordinate division programs.' }, { role: 'Master of Ceremony', period: '2026 · 5th Graduation Ceremony, Pondok Pesantren Daarul Huffazh Banten', text: 'Guided the event program, helped maintain the flow of the ceremony, and practiced public speaking and event coordination.' }, { role: '3rd Place — Bekasi City Speech Competition', period: '2016', text: 'Achieved 3rd place in a city-level speech competition in Bekasi. This experience helped develop my public speaking skills, confidence, and ability to communicate ideas clearly in front of an audience.' }] },
    education: { kicker: '05 — Education', title: 'Places where the foundation is forming.', items: [{ name: 'SMK Skill Village Islamic School', period: '2026–Present', detail: 'PPLG (Software and Game Development).' }, { name: 'Pondok Pesantren Tahfizh, Ulumusyar’i, wal Lughoh — Darul Huffazh Banten', period: '2023–2026', detail: "Qur'an memorization, Islamic studies, Arabic and English language learning." }, { name: 'SD Negeri Karang Satria 05', period: '2017–2023', detail: '' }] },
    achievements: { kicker: '06 — Achievements', title: 'Milestones & Growth', subtitle: 'A record of learning, effort, and progress along the way.', placeholder: 'Certificate placeholder', items: ['Frontend Developer Competency Certification', 'UI/UX Design Beginner Competency Certification', 'Storytelling Competition — 1st Place', 'Santri Gemilang Award'], captions: ['A step forward in building for the web.', 'Learning to design with clarity and purpose.', 'Securing first place in a storytelling competition, demonstrating communication and storytelling abilities.', 'A recognition received during my time at the Islamic boarding school, marking a meaningful part of my personal and educational journey.'] },
    gallery: { kicker: '07 — Personal gallery', title: 'Beyond the screen', subtitle: 'A glimpse into the moments, ideas, and spaces that shape my process.', placeholder: 'Gallery image', items: [
      [
        { title: 'A quiet desk', caption: 'Where ideas find their place.' },
        { title: 'Notes in progress', caption: 'Small thoughts, slowly taking shape.' },
        { title: 'Learning in light', caption: 'Finding something new in every day.' },
        { title: 'A wireframe study', caption: 'Exploring how ideas take form.' },
        { title: 'In between', caption: 'A small pause in the process.' },
        { title: 'Daily notes', caption: 'Keeping track of what matters.' }
      ],
      [
        { title: 'Open space', caption: 'Room to think and reset.' },
        { title: 'Work in motion', caption: 'Progress, one step at a time.' },
        { title: 'Small details', caption: 'Noticing what often gets missed.' },
        { title: 'Quiet focus', caption: 'Staying with one thing a bit longer.' },
        { title: 'Familiar corner', caption: 'A place to come back to.' },
        { title: 'After hours', caption: 'When the day slows down.' }
      ]
    ] },
    contact: { kicker: '08 — Contact', title: 'Have a thoughtful idea?', subtitle: 'I’m open to conversations about building, learning, and making digital experiences more useful.', email: 'Write to me', github: 'GitHub', instagram: 'Instagram', threads: 'Threads', form: { heading: 'Send me a message.', name: 'Name', namePlaceholder: 'Your name', email: 'Email', emailPlaceholder: 'Your email address', subject: 'Subject', subjectPlaceholder: 'What is this about?', message: 'Message', messagePlaceholder: 'Write your message here...', send: 'Send Message', sending: 'Sending...', sent: 'Message Sent', success: 'Your message has been sent successfully.', error: 'Something went wrong. Please try again.', required: 'Please fill in all fields.', invalidEmail: 'Please enter a valid email address.' } },
    footer: 'Designed and built by Darsa Ulil Albab. A small archive of what I’m learning, making, and improving.', status: { Completed: 'Completed', 'In Development': 'In Development' }, theme: { light: 'Light mode', dark: 'Dark mode' }, language: 'Switch language'
  },
  id: {
    nav: { home: 'Beranda', about: 'Tentang', skills: 'Keahlian', projects: 'Proyek', experience: 'Pengalaman', education: 'Pendidikan', achievements: 'Pencapaian', gallery: 'Galeri', contact: 'Kontak' },
    hero: { eyebrow: 'Web / Interface / Curiosity', title: 'darsaulilalbab', tagline: 'Designing the space between an idea and its interface.', role: 'Web Developer | UI/UX Designer', intro: 'Hai, saya Darsa — Web Developer dan UI/UX Designer yang senang mengeksplorasi teknologi, merancang interface, dan membangun pengalaman digital.', work: 'Lihat Karya Saya', contact: 'Hubungi Saya', placeholder: 'Placeholder foto profil' },
    about: { kicker: '01 — Tentang saya', title: 'Belajar secara terbuka, membangun dengan niat.', short: 'Hai, saya Darsa — Web Developer dan UI/UX Designer yang senang mengeksplorasi teknologi, merancang interface, dan membangun pengalaman digital. Saat ini saya belajar, berkarya, dan meningkatkan kemampuan melalui proyek pribadi serta eksplorasi berkelanjutan.', long: 'Saya adalah penggemar teknologi dengan ketertarikan yang terus tumbuh pada web development dan UI/UX design. Saya senang mengubah ide menjadi produk digital, mencoba teknologi baru, dan mencari cara agar pengalaman digital lebih berguna serta menarik.\n\nPerjalanan saya juga melampaui teknologi. Melalui pengalaman di organisasi kesiswaan dan peran kepemimpinan, saya belajar pentingnya komunikasi, tanggung jawab, kerja sama, dan disiplin.\n\nSaya percaya bahwa belajar adalah proses berkelanjutan, dan setiap proyek adalah kesempatan untuk tumbuh, mengeksplorasi, serta menciptakan sesuatu yang lebih baik.', current: 'Sedang belajar / berkarya / berkembang', gallery: [
      { title: 'A quiet corner', caption: 'Tempat saya melambat dan merapikan pikiran.' },
      { title: 'In the making', caption: 'Langkah-langkah kecil yang membentuk cara saya bekerja.' },
      { title: 'Things I keep close', caption: 'Hal-hal yang akrab dalam keseharian saya.' },
      { title: 'A moment to pause', caption: 'Berhenti sejenak di sela kesibukan.' }
    ] },
    skills: { kicker: '02 — Keahlian', title: 'Kosakata kerja yang terus bertambah.', subtitle: 'Tools dan praktik yang saya gunakan, dengan ruang untuk pertanyaan berikutnya.' },
    projects: { kicker: '03 — Karya pilihan', title: 'Sistem kecil, pelajaran nyata.', subtitle: 'Indeks visual karya selesai dan satu prototype yang masih dikembangkan.', live: 'Lihat demo', docs: 'Dokumentasi segera hadir', placeholder: 'Pratinjau', captions: ['Cara praktis untuk mengatur tugas dan tetap terarah.', 'Mencoba bagaimana teknologi sederhana bisa membantu kebutuhan sehari-hari.', 'Pengalaman web sederhana yang dibangun dari konsep kedai kopi.', 'Proyek kecil yang berfokus pada logika dan interaksi.'] },
    experience: { kicker: '04 — Pengalaman', title: 'Tanggung jawab meninggalkan jejak.', subtitle: 'Pengalaman organisasi dan acara yang membentuk cara saya berkomunikasi dan berkoordinasi.', items: [{ role: 'Chairman of OSPEN', period: '2025–2026', text: 'Memimpin dan mengoordinasikan kegiatan siswa, mengatur program, mengoordinasikan siswa, mendukung aktivitas organisasi, serta membantu menjaga disiplin dan tanggung jawab.' }, { role: 'Head of Language & Worship Division', period: '2024–2025', text: 'Mendukung praktik bahasa Arab dan Inggris, mengawasi kedisiplinan ibadah harian, serta membantu mengoordinasikan program divisi.' }, { role: 'Master of Ceremony', period: '2026 · Wisuda ke-5 Pondok Pesantren Daarul Huffazh Banten', text: 'Memandu rangkaian acara, membantu menjaga alur upacara, serta melatih public speaking dan koordinasi acara.' }, { role: 'Juara 3 — Lomba Pidato Se-Kota Bekasi', period: '2016', text: 'Meraih Juara 3 dalam kompetisi pidato tingkat Kota Bekasi. Pengalaman ini menjadi bagian dari pengembangan kemampuan berbicara di depan umum, kepercayaan diri, dan penyampaian gagasan secara jelas di hadapan audiens.' }] },
    education: { kicker: '05 — Pendidikan', title: 'Tempat fondasi sedang dibentuk.', items: [{ name: 'SMK Skill Village Islamic School', period: '2026–Sekarang', detail: 'PPLG (Pengembangan Perangkat Lunak dan Gim).' }, { name: 'Pondok Pesantren Tahfizh, Ulumusyar’i, wal Lughoh — Darul Huffazh Banten', period: '2023–2026', detail: 'Hafalan Al-Qur’an, studi Islam, serta pembelajaran bahasa Arab dan Inggris.' }, { name: 'SD Negeri Karang Satria 05', period: '2017–2023', detail: '' }] },
    achievements: { kicker: '06 — Pencapaian', title: 'Jejak Belajar & Berkembang', subtitle: 'Catatan tentang belajar, usaha, dan proses yang terus berjalan.', placeholder: 'Sertifikat', items: ['Sertifikasi Kompetensi Frontend Developer', 'Sertifikasi Kompetensi UI/UX Design Beginner', 'Storytelling Competition — 1st Place', 'Santri Gemilang Award'], captions: ['Satu langkah maju dalam membangun untuk web.', 'Belajar merancang dengan lebih jelas dan terarah.', 'Menjuarai juara 1 dalam kompetisi storytelling, menunjukkan kemampuan komunikasi dan penyampaian cerita.', 'Penghargaan yang diperoleh selama menempuh pendidikan di pesantren dan menjadi bagian dari perjalanan pembelajaran serta pengembangan diri.'] },
    gallery: { kicker: '07 — Galeri personal', title: 'Di Luar Layar', subtitle: 'Sekilas tentang momen, ide, dan ruang yang membentuk proses saya.', placeholder: 'Gambar galeri', items: [
      [
        { title: 'A quiet desk', caption: 'Tempat ide-ide menemukan ruangnya.' },
        { title: 'Notes in progress', caption: 'Pikiran kecil yang perlahan terbentuk.' },
        { title: 'Learning in light', caption: 'Selalu ada hal baru untuk dipelajari setiap hari.' },
        { title: 'A wireframe study', caption: 'Mencoba memberi bentuk pada sebuah ide.' },
        { title: 'In between', caption: 'Jeda kecil di tengah proses.' },
        { title: 'Daily notes', caption: 'Mencatat hal-hal yang penting.' }
      ],
      [
        { title: 'Open space', caption: 'Ruang untuk berpikir dan beristirahat sejenak.' },
        { title: 'Work in motion', caption: 'Progres yang berjalan langkah demi langkah.' },
        { title: 'Small details', caption: 'Memperhatikan hal-hal kecil yang sering terlewat.' },
        { title: 'Quiet focus', caption: 'Bertahan sedikit lebih lama pada satu hal.' },
        { title: 'Familiar corner', caption: 'Sudut yang selalu nyaman untuk kembali.' },
        { title: 'After hours', caption: 'Saat hari mulai melambat.' }
      ]
    ] },
    contact: { kicker: '08 — Kontak', title: 'Punya ide yang ingin dipikirkan bersama?', subtitle: 'Saya terbuka untuk percakapan tentang membangun, belajar, dan membuat pengalaman digital lebih berguna.', email: 'Kirim email', github: 'GitHub', instagram: 'Instagram', threads: 'Threads', form: { heading: 'Kirim saya pesan.', name: 'Nama', namePlaceholder: 'Nama Anda', email: 'Email', emailPlaceholder: 'Alamat email Anda', subject: 'Subjek', subjectPlaceholder: 'Tentang apa ini?', message: 'Pesan', messagePlaceholder: 'Tulis pesan Anda di sini...', send: 'Kirim Pesan', sending: 'Mengirim...', sent: 'Pesan Terkirim', success: 'Pesan Anda berhasil dikirim.', error: 'Terjadi kesalahan. Silakan coba lagi.', required: 'Harap isi semua kolom.', invalidEmail: 'Harap masukkan alamat email yang valid.' } },
    footer: 'Dirancang dan dibangun oleh Darsa Ulil Albab. Arsip kecil tentang hal yang sedang saya pelajari, buat, dan kembangkan.', status: { Completed: 'Selesai', 'In Development': 'Dalam Pengembangan' }, theme: { light: 'Mode terang', dark: 'Mode gelap' }, language: 'Ganti bahasa'
  }
} as const

export type Copy = typeof copy[Language]
