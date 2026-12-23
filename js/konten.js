/* ==========================================================================
   KONTEN STUDYGRAM: satu-satunya file yang perlu diubah pemilik website.
   - Ganti teks di antara tanda kutip, simpan, lalu muat ulang halaman.
   - Tautan yang masih kosong ("") tetap bisa diklik: pengunjung mendapat
     pemberitahuan bahwa tautan sedang disiapkan.
   ========================================================================== */
window.STUDYGRAM = {

  /* 1. TAUTAN: tempel alamat lengkap, diawali https:// */
  tautan: {
    formIndividu: "",   // Google Form siswa, Private Individu
    formGroup:    "",   // Google Form siswa, Private Group (boleh sama)
    formTutor:    "",   // Google Form rekrutmen tutor
    instagram:    "",   // contoh bentuk: https://www.instagram.com/namaakun
    shopee:       "",   // alamat toko Shopee
    whatsapp:     "",   // contoh bentuk: https://wa.me/62xxxxxxxxxx
    email:        ""    // alamat email saja, tanpa https://
  },

  /* 2. PROFIL: kosong = tampil keterangan "sedang disiapkan" */
  profil: {
    sejarah: "",
    visi: "",
    misi: []            // contoh: ["Misi pertama", "Misi kedua"]
  },

  /* 3. HARGA: dipakai di semua halaman, cukup diubah di sini.
        Untuk harga tunggal, samakan nilai min dan max. */
  satuanHarga: "",      // isi setelah dikonfirmasi, contoh: "per sesi"
  harga: [
    { id: "nasional",      nama: "Kurikulum Nasional",      min: 150000, max: 200000, untuk: "Siswa SD, SMP, dan SMA yang belajar dengan kurikulum nasional." },
    { id: "internasional", nama: "Kurikulum Internasional", min: 200000, max: 400000, untuk: "Siswa SD, SMP, dan SMA yang belajar dengan kurikulum internasional." },
    { id: "utbk",          nama: "Persiapan UTBK",          min: 300000, max: 300000, untuk: "Calon mahasiswa yang bersiap menghadapi UTBK." }
  ],

  /* 4. JENJANG */
  jenjang: [
    { id: "sd",   nama: "SD",   panjang: "Sekolah Dasar",              teks: "Menguatkan dasar belajar dengan pendampingan yang sabar dan runtut." },
    { id: "smp",  nama: "SMP",  panjang: "Sekolah Menengah Pertama",   teks: "Membantu siswa memahami konsep, bukan sekadar menghafal rumus." },
    { id: "sma",  nama: "SMA",  panjang: "Sekolah Menengah Atas",      teks: "Pendampingan untuk materi yang makin dalam dan persiapan ujian sekolah." },
    { id: "utbk", nama: "UTBK", panjang: "Ujian Tulis Berbasis Komputer", teks: "Persiapan terarah bagi calon mahasiswa untuk menghadapi UTBK." }
  ],

  /* 5. TESTIMONI: isi hanya dengan testimoni asli yang sudah diizinkan.
        Contoh bentuk:
        { nama: "Nama", peran: "Siswa SMA", isi: "Isi testimoni" }          */
  testimoni: [],

  /* 6. BONUS REFERRAL: isi setelah bentuk bonus resmi ditetapkan */
  bonus: "",

  /* 7. HONOR TUTOR (kurikulum nasional).
        Sisa alokasi dihitung otomatis dan tampil sebagai "menunggu
        konfirmasi" selama honorTutor + studygram belum sama dengan pembayaran.
        Ubah tampilkan menjadi false untuk menyembunyikan rincian ini. */
  honor: { tampilkan: true, pembayaran: 150000, honorTutor: 90000, studygram: 50000 }
};
