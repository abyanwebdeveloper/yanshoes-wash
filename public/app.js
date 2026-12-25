const { useState } = React;
const html = htm.bind(React.createElement);

// Nomor WhatsApp 085735156896 (format internasional)
const WA = '6285735156896';
const CHAT = `https://wa.me/${WA}?text=${encodeURIComponent('Halo Yanshoes Wash, saya mau tanya soal cuci sepatu.')}`;

const LAYANAN = [
  { nama: 'Deep Clean', harga: 12000, info: 'Pembersihan menyeluruh untuk sepatu yang kotor membandel.',
    isi: ['Upper dan midsole', 'Outsole (sol bawah)', 'Insole dan tali sepatu', 'Bagian dalam sepatu'] },
  { nama: 'Simple Clean', harga: 10000, info: 'Pembersihan cepat untuk perawatan rutin.',
    isi: ['Upper (bagian luar)', 'Midsole (sisi sol)', 'Lap dan pengeringan'] },
];
const LANGKAH = [
  ['Pesan', 'Isi formulir, lalu kirim lewat WhatsApp.'],
  ['Antar sepatu', 'Serahkan sepatumu kepada kami.'],
  ['Dicuci', 'Sepatu disikat dan dibersihkan sesuai paket.'],
  ['Ambil', 'Sepatu bersih siap dipakai lagi.'],
];
const rupiah = n => 'Rp' + n.toLocaleString('id-ID');

function App() {
  const [f, setF] = useState({ nama: '', layanan: 'Deep Clean', jumlah: 1 });
  const total = LAYANAN.find(l => l.nama === f.layanan).harga * f.jumlah;
  const ubah = e => setF({ ...f, [e.target.name]: e.target.name === 'jumlah' ? Number(e.target.value) : e.target.value });

  const pilih = nama => {
    setF({ ...f, layanan: nama });
    document.getElementById('pesan').scrollIntoView({ behavior: 'smooth' });
  };

  const kirim = async e => {
    e.preventDefault();
    // Simpan ke server; WhatsApp tetap dibuka walau server tidak aktif
    try {
      await fetch('/api/pesanan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
    } catch (err) { console.warn('Pesanan tidak tersimpan di server', err); }
    const teks = `Halo Yanshoes Wash, saya ${f.nama} mau pesan ${f.layanan} ${f.jumlah} pasang. Total ${rupiah(total)}.`;
    window.location.href = `https://wa.me/${WA}?text=${encodeURIComponent(teks)}`;
  };

  return html`
  <header>
    <a class="brand" href="#beranda"><img src="logo.png" alt="" />Yanshoes Wash</a>
    <nav><a href="#harga">Harga</a><a href="#cara">Cara pesan</a><a href="#tanya">Tanya jawab</a><a class="btn kecil" href="#pesan">Pesan</a></nav>
  </header>
  <main>
    <section class="hero" id="beranda">
      <div>
        <h1>Sepatu kotor masuk, pulang segar lagi.</h1>
        <p>Jasa cuci sepatu Yanshoes Wash. Bersih, rapi, dan ramah di kantong, mulai ${rupiah(10000)}.</p>
        <a class="btn" href="#pesan">Pesan cuci sepatu</a>
        <a class="btn garis" href="#harga">Lihat harga</a>
        <p>WhatsApp: <a href=${CHAT} target="_blank" rel="noopener"><strong>0857-3515-6896</strong></a></p>
      </div>
      <div class="gelembung">
        ${[1, 2, 3, 4].map(i => html`<i key=${i}></i>`)}
        <img src="logo.png" alt="Logo Yanshoes Cuci Sepatu" />
      </div>
    </section>

    <div class="janji">
      ${[['Harga jelas', 'Mulai Rp10.000 per pasang'], ['Dua pilihan paket', 'Sesuaikan dengan kondisi sepatu'], ['Pesan mudah', 'Cukup lewat WhatsApp']].map(([j, d]) => html`<p key=${j}><strong>${j}</strong>${d}</p>`)}
    </div>

    <section class="pita" id="harga">
      <h2>Daftar harga</h2>
      <div class="paket">
        ${LAYANAN.map(l => html`
          <article key=${l.nama}>
            <h3>${l.nama}</h3>
            <p class="harga">${rupiah(l.harga)} <small>per pasang</small></p>
            <p>${l.info}</p>
            <ul>${l.isi.map(x => html`<li key=${x}>${x}</li>`)}</ul>
            <button class="btn" onClick=${() => pilih(l.nama)}>Pilih ${l.nama}</button>
          </article>`)}
      </div>
    </section>

    <section id="cara">
      <h2>Cara pesan</h2>
      <ol>${LANGKAH.map(([j, d]) => html`<li key=${j}><h3>${j}</h3><p>${d}</p></li>`)}</ol>
    </section>

    <section class="pita" id="tanya">
      <h2>Tanya jawab</h2>
      <div class="faq">
        ${[['Paket mana yang cocok untuk sepatu saya?', 'Simple Clean untuk debu dan kotoran ringan. Deep Clean untuk noda membandel atau sepatu yang lama tidak dicuci.'],
          ['Berapa lama pengerjaannya?', 'Tergantung kondisi sepatu dan antrean. Tanyakan perkiraan waktunya lewat WhatsApp.'],
          ['Apakah semua bahan bisa dicuci?', 'Untuk bahan khusus seperti suede atau kulit, kirim foto sepatumu dulu lewat WhatsApp.'],
          ['Bagaimana cara antar dan ambil sepatu?', 'Atur waktu dan tempatnya bersama kami lewat WhatsApp.']].map(([t, j]) => html`<details key=${t}><summary>${t}</summary><p>${j}</p></details>`)}
      </div>
    </section>

    <section class="pesan" id="pesan">
      <h2>Pesan sekarang</h2>
      <form onSubmit=${kirim}>
        <label>Nama<input name="nama" required maxLength="60" value=${f.nama} onChange=${ubah} /></label>
        <label>Paket<select name="layanan" value=${f.layanan} onChange=${ubah}>
          ${LAYANAN.map(l => html`<option key=${l.nama}>${l.nama}</option>`)}
        </select></label>
        <label>Jumlah pasang<input type="number" name="jumlah" min="1" max="20" required value=${f.jumlah || ''} onChange=${ubah} /></label>
        <p class="total">Total <strong>${rupiah(total)}</strong></p>
        <button class="btn">Kirim lewat WhatsApp</button>
      </form>
    </section>
  </main>
  <a class="wa" href=${CHAT} target="_blank" rel="noopener">Chat WhatsApp</a>
  <footer>
    <div><h3>Yanshoes Wash</h3><p>Jasa cuci sepatu dengan paket Deep Clean dan Simple Clean.</p></div>
    <div><h3>Hubungi kami</h3><p><a href=${CHAT} target="_blank" rel="noopener">WhatsApp 0857-3515-6896</a></p></div>
    <p class="hak">© ${new Date().getFullYear()} Yanshoes Wash</p>
  </footer>`;
}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);
