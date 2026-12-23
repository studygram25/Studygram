/* Logika tampilan. Untuk mengubah isi website, edit js/konten.js. */
{
const K = window.STUDYGRAM;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const aman = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const kisaran = h => h.min === h.max ? `<span>${rp(h.min)}</span>` : `<span>${rp(h.min)}–</span><wbr><span>${rp(h.max)}</span>`;
const satuan = K.satuanHarga ? ` <small>${aman(K.satuanHarga)}</small>` : '';
const isi = (nama, html) => $$(`[data-isi="${nama}"]`).forEach(el => el.innerHTML = html);
const segera = apa => `<p>${apa} Studygram sedang disiapkan dan akan ditampilkan di sini.</p>`;

/* ---------- Komponen ---------- */
const gambar = {
  sd: `<path d="M24 96h66v66H24z" fill="#ed553b"/><path d="M94 96h66v66H94z" fill="#20639b"/><path d="M59 26h66v66H59z" fill="#fff"/><g font-family="Fredoka,sans-serif" font-weight="700" font-size="46" text-anchor="middle"><text x="57" y="146" fill="#fff">B</text><text x="127" y="146" fill="#fff">C</text><text x="92" y="76" fill="#08203a">A</text></g><path d="M172 162l-8-20V44h22v98z" fill="#5ce1e6"/><path d="M164 142h22l-11 20z" fill="#08203a"/><path d="M164 44v-8q0-8 11-8t11 8v8z" fill="#ed553b"/>`,
  smp: `<path d="M20 162V40l122 122z" fill="#fff"/><path d="M46 136v-34l34 34z" fill="#7ed957"/><path d="M20 62h12M20 82h18M20 102h12M20 122h18M20 142h12" stroke="#08203a" stroke-width="4"/><g transform="rotate(14 150 80)"><path d="M146 40l-26 100M152 40l26 100" stroke="#20639b" stroke-width="11" stroke-linecap="round"/><circle cx="149" cy="34" r="14" fill="#ed553b"/><path d="M128 98h42" stroke="#20639b" stroke-width="7"/></g>`,
  sma: `<path d="M66 28h40v46l44 74q8 16-10 16H32q-18 0-10-16l44-74z" fill="#fff"/><path d="M44 114h84l22 34q6 12-10 12H32q-14 0-8-12z" fill="#ed553b"/><rect x="58" y="20" width="56" height="14" rx="7" fill="#08203a"/><circle cx="70" cy="138" r="8" fill="#feeb73"/><circle cx="102" cy="130" r="6" fill="#feeb73"/><g fill="none" stroke="#20639b" stroke-width="5"><ellipse cx="154" cy="58" rx="36" ry="13" transform="rotate(35 154 58)"/><ellipse cx="154" cy="58" rx="36" ry="13" transform="rotate(-35 154 58)"/></g><circle cx="154" cy="58" r="8" fill="#08203a"/>`,
  utbk: `<rect x="14" y="26" width="172" height="112" rx="12" fill="#08203a"/><rect x="24" y="36" width="152" height="92" rx="5" fill="#fff"/><path d="M82 138h36l6 24H76z" fill="#20639b"/><rect x="58" y="158" width="84" height="10" rx="5" fill="#08203a"/><g fill="none" stroke="#20639b" stroke-width="4"><circle cx="44" cy="58" r="7"/><circle cx="44" cy="106" r="7"/></g><circle cx="44" cy="82" r="9" fill="#7ed957"/><path d="M62 58h52M62 82h40M62 106h46" stroke="#08203a" stroke-width="6" stroke-linecap="round"/><circle cx="146" cy="74" r="20" fill="#feeb73" stroke="#08203a" stroke-width="5"/><path d="M146 62v12l8 6" fill="none" stroke="#08203a" stroke-width="5" stroke-linecap="round"/>`
};

isi('jenjang', K.jenjang.map(j => `
  <li><div class="isi">
    <h3>${aman(j.nama)}</h3><strong>${aman(j.panjang)}</strong><p>${aman(j.teks)}</p>
    <div class="aksi"><a href="#registration" data-jenjang="${aman(j.id)}" aria-label="Daftar ${aman(j.nama)}">Daftar ${aman(j.nama)}</a><a href="#price-list" aria-label="Lihat harga ${aman(j.nama)}">Lihat harga</a></div>
  </div><svg viewBox="0 0 200 190" aria-hidden="true">${gambar[j.id] || ''}</svg></li>`).join(''));

const maks = Math.max(...K.harga.map(h => h.max));
const warna = ['var(--toska)', 'var(--hijau)', 'var(--merah)'];
isi('harga', K.harga.map((h, i) => {
  const lebar = Math.max((h.max - h.min) / maks * 100, 4), kiri = Math.min(h.min / maks * 100, 100 - lebar);
  return `<li><h3>${aman(h.nama)}</h3><p class="angka">${kisaran(h)}${satuan}</p><p>${aman(h.untuk)}</p>
    <div aria-hidden="true"><div class="skala"><i style="--w:${warna[i % 3]};left:${kiri}%;width:${lebar}%"></i></div><div class="ujung"><span>Rp0</span><span>${rp(maks)}</span></div></div>
    <a class="tombol" href="#registration" data-program="${aman(h.id)}" aria-label="Daftar ${aman(h.nama)}">Daftar Sekarang</a></li>`;
}).join(''));

isi('sejarah', K.profil.sejarah ? `<p>${aman(K.profil.sejarah)}</p>` : segera('Sejarah'));
isi('visi', K.profil.visi ? `<p>${aman(K.profil.visi)}</p>` : segera('Visi'));
isi('misi', K.profil.misi.length ? `<ul class="misi">${K.profil.misi.map(m => `<li>${aman(m)}</li>`).join('')}</ul>` : segera('Misi'));
isi('bonus', 'Ajak satu teman bergabung di Studygram dan kamu akan mendapatkan bonus. ' + (K.bonus ? aman(K.bonus) : 'Bentuk bonusnya akan diumumkan resmi oleh Studygram.'));

isi('testimoni', K.testimoni.length
  ? `<ul class="kutipan" tabindex="0" aria-label="Testimoni">${K.testimoni.map(t => `<li><p>${aman(t.isi)}</p><div><b>${aman(t.nama)}</b>${aman(t.peran)}</div></li>`).join('')}</ul>`
  : `<div class="kosong"><svg viewBox="0 0 190 150" aria-hidden="true"><path d="M20 8h96q18 0 18 18v44q0 18-18 18H62l-28 24 4-24H20Q2 88 2 70V26Q2 8 20 8z" fill="#5ce1e6"/><path d="M92 58h76q18 0 18 18v32q0 18-18 18h-4l4 22-28-22H92q-18 0-18-18V76q0-18 18-18z" fill="#20639b"/><path d="M96 84h68M96 102h44" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>
     <div><h3>Belum ada testimoni</h3><p>Cerita dari siswa dan orang tua yang belajar bersama Studygram akan tampil di sini.</p><a href="#registration">Jadilah siswa Studygram</a></div></div>`);

/* ---------- Honor tutor ---------- */
const H = K.honor;
if (H.tampilkan) {
  const sisa = H.pembayaran - H.honorTutor - H.studygram;
  const bagian = [['Honor tutor', H.honorTutor, 'var(--hijau)'], ['Bagian Studygram', H.studygram, 'var(--biru)']];
  if (sisa > 0) bagian.push(['Alokasi menunggu konfirmasi pengelola', sisa, 'var(--merah)']);
  isi('honor-teks', `Untuk layanan kurikulum nasional dengan harga ${rp(H.pembayaran)}, tutor menerima ${rp(H.honorTutor)}.`);
  isi('honor', `<div class="bagi" aria-hidden="true">${bagian.map(b => `<i style="--w:${b[2]};--l:${b[1] / H.pembayaran * 100}%"></i>`).join('')}</div>
    <ul class="rincian">${bagian.map(b => `<li style="--w:${b[2]}">${b[0]}<b>${rp(b[1])}</b></li>`).join('')}<li>Pembayaran orang tua<b>${rp(H.pembayaran)}</b></li></ul>`);
} else $('[data-honor]').hidden = true;

/* ---------- Tautan luar ---------- */
const nama = { formIndividu: 'Formulir Private Individu', formGroup: 'Formulir Private Group', formTutor: 'Formulir pendaftaran tutor', instagram: 'Instagram Studygram', shopee: 'Toko Shopee Studygram', whatsapp: 'WhatsApp Studygram', email: 'Email Studygram' };
const alamat = k => {
  const v = (K.tautan[k] || '').trim();
  if (k === 'email') return /^\S+@\S+\.\S+$/.test(v) ? 'mailto:' + v : '';
  return /^https:\/\/\S+$/.test(v) ? v : '';
};
isi('kontak', ['whatsapp', 'email', 'instagram'].map(k => {
  const a = alamat(k), teks = k === 'email' ? K.tautan.email : 'Buka';
  return `<li><a data-tautan="${k}"><b>${{ whatsapp: 'WhatsApp', email: 'Email', instagram: 'Instagram' }[k]}</b><span>${a ? aman(teks) : 'Segera tersedia'}</span></a></li>`;
}).join(''));

const pasang = el => {
  const a = alamat(el.dataset.tautan);
  el.href = a || '#contact';
  if (a && a.startsWith('https')) { el.target = '_blank'; el.rel = 'noopener'; }
  else { el.removeAttribute('target'); el.removeAttribute('rel'); }
};
$$('[data-tautan]').forEach(pasang);

const info = $('#info');
document.addEventListener('click', e => {
  const el = e.target.closest('[data-tautan]');
  if (!el || alamat(el.dataset.tautan)) return;
  e.preventDefault();
  const k = el.dataset.tautan;
  $('#info-judul').textContent = nama[k] + ' segera tersedia';
  $('#info-teks').textContent = 'Tautan resminya sedang disiapkan oleh Studygram. Silakan kembali lagi nanti.';
  $('#info-pengelola').textContent = `Untuk pengelola: isi "${k}" di file js/konten.js agar tombol ini aktif.`;
  info.showModal();
});
info.addEventListener('click', e => { if (e.target === info || e.target.closest('[data-tutup]')) info.close(); });

/* ---------- Pendaftaran ---------- */
isi('pilih-jenjang', K.jenjang.map((j, i) => `<label><input type="radio" name="jenjang" id="jenjang-${aman(j.id)}" value="${aman(j.id)}"${i ? '' : ' checked'}><b>${aman(j.nama)}</b></label>`).join(''));
const form = $('#form-daftar');
const ringkas = () => {
  const d = new FormData(form), utbk = d.get('jenjang') === 'utbk';
  $('[data-kurikulum]').hidden = utbk;
  const h = K.harga.find(x => x.id === (utbk ? 'utbk' : d.get('kurikulum')));
  const kelas = d.get('kelas') === 'formGroup' ? 'Private Group, minimal 5 peserta' : 'Private Individu';
  const j = K.jenjang.find(x => x.id === d.get('jenjang'));
  isi('ringkas', `<div><dt>Kelas</dt><dd>${kelas}</dd></div><div><dt>Program</dt><dd>${utbk ? '' : aman(j.nama) + ', '}${aman(h.nama)}</dd></div><div class="total"><dt>Harga program</dt><dd>${kisaran(h)}${satuan}</dd></div>`);
  const l = $('#lanjut'); l.dataset.tautan = d.get('kelas'); pasang(l);
};
form.addEventListener('change', ringkas);
form.addEventListener('submit', e => e.preventDefault());
ringkas();
document.addEventListener('click', e => {
  const el = e.target.closest('[data-jenjang],[data-program]');
  if (!el) return;
  const { jenjang, program } = el.dataset;
  if (jenjang) form.elements.jenjang.value = jenjang;
  else if (program === 'utbk') form.elements.jenjang.value = 'utbk';
  else {
    form.elements.kurikulum.value = program;
    if (form.elements.jenjang.value === 'utbk') form.elements.jenjang.value = K.jenjang[0].id;
  }
  ringkas();
});

/* ---------- Salin ajakan ---------- */
$('[data-salin]').addEventListener('click', async () => {
  const teks = 'Yuk, belajar bareng aku di Studygram! ' + location.href.split('#')[0];
  let pesan = 'Ajakan sudah disalin. Tempel dan kirim ke temanmu.';
  try { await navigator.clipboard.writeText(teks); } catch { pesan = 'Salin dan kirim teks ini: ' + teks; }
  $('[data-status-salin]').textContent = pesan;
});

/* ---------- Navigasi halaman ---------- */
const menu = $('#menu'), buka = $('.buka');
const setMenu = b => { menu.classList.toggle('aktif', b); buka.setAttribute('aria-expanded', b); };
buka.addEventListener('click', () => setMenu(!menu.classList.contains('aktif')));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('aktif')) { setMenu(false); buka.focus(); } });
document.addEventListener('click', e => { if (!e.target.closest('.kepala')) setMenu(false); });

const halaman = $$('[data-halaman]');
const judul = { home: 'Studygram: bimbingan belajar online', about: 'Tentang Studygram', tutor: 'Menjadi tutor Studygram', registration: 'Pendaftaran siswa Studygram' };
let kini;
const tampil = () => {
  let id = location.hash.slice(1) || 'home';
  if (id === 'utama') return;
  let el = document.getElementById(id);
  let h = el && el.closest('[data-halaman]');
  if (!h) { id = 'home'; el = document.getElementById(id); h = halaman[0]; }
  const n = h.dataset.halaman, ganti = n !== kini;
  halaman.forEach(x => x.hidden = x !== h);
  document.title = judul[n];
  $$('a[href^="#"]', menu).forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  setMenu(false);
  if (id === n) scrollTo({ top: 0, behavior: ganti ? 'instant' : 'auto' });
  else el.scrollIntoView({ behavior: ganti ? 'instant' : 'auto' });
  if (ganti && kini) $('#utama').focus({ preventScroll: true });
  kini = n;
};
addEventListener('hashchange', tampil);
/* klik ulang pada bagian yang sama tetap menggulir */
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && !a.dataset.tautan && a.hash === location.hash) { e.preventDefault(); tampil(); } });
tampil();
$('[data-tahun]').textContent = new Date().getFullYear();
}
