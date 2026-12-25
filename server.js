const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const DATA = path.join(__dirname, 'pesanan.json');
const HARGA = { 'Deep Clean': 12000, 'Simple Clean': 10000 };

app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/pesanan', (req, res) => {
  const nama = String(req.body.nama || '').trim().slice(0, 60);
  const layanan = req.body.layanan;
  const jumlah = Number(req.body.jumlah);
  if (!nama || !Object.hasOwn(HARGA, layanan) || !Number.isInteger(jumlah) || jumlah < 1 || jumlah > 20) {
    return res.status(400).json({ pesan: 'Data pesanan tidak lengkap.' });
  }
  const list = fs.existsSync(DATA) ? JSON.parse(fs.readFileSync(DATA, 'utf8')) : [];
  const pesanan = { waktu: new Date().toISOString(), nama, layanan, jumlah, total: HARGA[layanan] * jumlah };
  list.push(pesanan);
  fs.writeFileSync(DATA, JSON.stringify(list, null, 2));
  res.status(201).json(pesanan);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Yanshoes Wash jalan di http://localhost:${PORT}`));
