const $ = (id) => document.getElementById(id);
const tgl = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// abaikan huruf kapital dan spasi berlebih
const norm = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();

// Isi halaman dari data.js
$('sekolah').textContent = $('fSekolah').textContent = DATA.sekolah;
$('fAlamat').textContent = DATA.alamat;
$('kabinet').textContent = DATA.kabinet;
$('fKabinet').textContent = 'OSIS & MPK ' + DATA.kabinet;
$('judul').textContent = DATA.judul;
$('subjudul').textContent = DATA.subjudul;
$('listPengumuman').innerHTML = DATA.pengumuman.length
  ? DATA.pengumuman.map((p) => `<div class="item"><b>${esc(p.judul)}</b><br>${esc(p.isi)}<br><small>${tgl(p.tanggal)}</small></div>`).join('')
  : '<p>Belum ada pengumuman.</p>';
$('listJadwal').innerHTML = DATA.jadwal.length
  ? DATA.jadwal.map((j) => `<li><span class="tgl">${tgl(j.tanggal)}</span><span><b>${esc(j.kegiatan)}</b><br>${esc(j.ket)}</span></li>`).join('')
  : '<li>Jadwal belum tersedia.</li>';
$('listTahapan').innerHTML = DATA.tahapan.map((t) => `<li>${esc(t)}</li>`).join('');

// Cek kelulusan: hanya mencari SATU nama yang cocok persis
function konfeti() {
  const warna = ['#2f5bff', '#7b3fe4', '#ff4d9d', '#ff8a2b', '#22c55e'];
  return Array.from({ length: 24 }, (_, i) =>
    `<span class="konfeti" style="left:${(i * 4.3) % 100}%;background:${warna[i % 5]};animation-delay:${(i % 6) * 0.12}s"></span>`).join('');
}

$('formCek').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = norm($('nama').value);
  const box = $('hasil');
  if (q.length < 3) { box.innerHTML = '<p role="alert">Isi nama lengkap minimal 3 huruf.</p>'; return; }
  const p = DATA.peserta.find((x) => norm(x.nama) === q);
  if (!p) {
    box.innerHTML = `<div class="res none"><span class="badge">DATA TIDAK DITEMUKAN</span><h3>Nama belum terdaftar</h3><p>Periksa ejaan nama lengkapmu, atau hubungi panitia.</p></div>`;
    return;
  }
  const org = p.divisi ? ` ${p.divisi}` : ' OSIS & MPK';
  if (p.status === 'lulus') {
    box.innerHTML = `<div class="res lulus">${konfeti()}<span class="badge">LOLOS</span><h3>${esc(p.nama)}</h3><p><b>Selamat! Kamu dinyatakan lolos seleksi${esc(org)} ${esc(DATA.kabinet)} ${esc(DATA.sekolah)}.</b></p><p>${esc(p.keterangan || 'Informasi kegiatan selanjutnya akan disampaikan oleh panitia.')}</p></div>`;
  } else {
    box.innerHTML = `<div class="res tidak_lulus"><span class="badge">BELUM LOLOS</span><h3>${esc(p.nama)}</h3><p>${esc(p.keterangan || 'Terima kasih sudah berani mencoba dan mengikuti seluruh proses seleksi. Kamu belum lolos kali ini, tapi masih banyak cara untuk berkontribusi dan berkembang. Tetap semangat!')}</p></div>`;
  }
});
