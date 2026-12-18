# Ms. Kholida - Portfolio 2026/2027

Website statis HTML/CSS/JavaScript. Tidak perlu npm atau framework.

## Struktur halaman
- `index.html`: Home, More about Me, Appreciations.
- `elementary.html`: Elementary, Strategic Plans, Summary of Unit Performance, Appreciation & Shout outs for Teachers, Others (konten belum tersedia, ditampilkan hanya ketika tombolnya diklik).
- `scope-of-work.html`: Scope of Work, Initiatives (konten belum tersedia, ditampilkan hanya ketika tombolnya diklik), IDP Mentoring, Programs and Events Mentoring, Family Engagement, Others.
- `professional-development.html`: Professional Development.

File HTML submenu lama berfungsi sebagai pengalihan ke section yang sesuai. Navigasi dan foto dapat diklik. Foto diperbesar dalam galeri tanpa caption atau nomor foto. Tombol Escape, panah kiri/kanan, swipe dan klik di luar gambar didukung.

Desain utama memakai SVG vektor dari PDF (termasuk outline judul Missoyi asli), dengan gambar sebagai aset individual dan navigasi HTML. Mode baca adalah pilihan untuk teks yang lebih besar di perangkat kecil. Font tidak disertakan sebagai file terpisah. Pada halaman Professional Development ditambahkan navigasi di bagian atas karena desain asli tidak memiliki menu utama. Initiatives dan Elementary Others hanya placeholder karena tidak ada isi di PDF. Tautan eksternal mengikuti PDF; izin akses dokumen tidak diubah.

## GitHub dan Vercel
1. Extract ZIP. Upload seluruh isi folder hasil ekstraksi ke root repository, bukan ZIP atau folder pembungkus. Ganti `index.html`, semua file HTML lain, `style.css`, `script.js` dan folder `assets` dengan versi terbaru (jangan hapus file konfigurasi repository yang masih diperlukan).
Jika mengunggah lewat website GitHub dan batas jumlah file tercapai, unggah root terlebih dahulu lalu folder `assets/photos` dan `assets/visual` secara terpisah; jangan ubah struktur folder.
2. Commit ke production branch (biasanya `main`).
3. Jika repository sudah terhubung ke Vercel, commit akan memicu deploy. Jika belum, impor repo ke Vercel; pilih Other, root `./`, build command kosong, output directory default.
4. Periksa izin publikasi foto siswa dan dokumen internal sebelum publikasi.
