# Ms. Kholida - Interactive Portfolio

Website HTML/CSS/JavaScript statis. Tidak perlu npm, framework, atau build.

## Deploy ke Vercel
1. Ekstrak ZIP. Pastikan `index.html`, `style.css`, `script.js`, halaman HTML lainnya dan folder `assets/` berada di root repository GitHub (bukan di subfolder tambahan).
2. Replace file lama dan commit/push. Contoh dari folder repo: `git add .`, `git commit -m "Make portfolio interactive"`, `git push`.
3. Di Vercel, import repo GitHub (atau gunakan project yang telah terhubung). Framework Preset: Other; Build Command kosong; Output Directory default/root; Install Command kosong/default.
4. Deploy. Jika auto-deployment aktif, push berikutnya akan men-deploy ulang secara otomatis.

## Navigasi
- Home: More about Me, Appreciations.
- Elementary: Strategic Plans, Summary of Unit Performance, Appreciation & Shout outs for Teachers, Others.
- Scope of Work: Initiatives, IDP Mentoring, Programs and Events Mentoring, Family Engagement, Others.
- Professional Development.

Total 15 halaman. Galeri dapat diperbesar, digeser dengan tombol/keyboard, dan ditutup dengan Escape. Menu mobile dapat dibuka/tutup. Semua gambar berasal dari PDF asli. Tautan eksternal asli dipertahankan; akses Google Drive/Heyzine mengikuti pengaturan pemilik dokumen. Initiatives dan Elementary > Others belum memiliki konten di PDF sehingga halaman menampilkan pemberitahuan, bukan konten rekaan.

## Edit
Ubah isi halaman HTML masing-masing; ubah tampilan global di `style.css`, interaksi di `script.js`, gambar di `assets/`. Untuk melihat lokal, buka `index.html` atau jalankan `python -m http.server 8000` dan kunjungi `http://localhost:8000`.

## Catatan publikasi
Portofolio mencakup foto siswa dan dokumentasi internal serta link mentoring. Pastikan izin publikasi dan pengaturan akses dokumen sesuai kebijakan sekolah sebelum deploy publik. Website statis ini tidak memiliki autentikasi atau database.
