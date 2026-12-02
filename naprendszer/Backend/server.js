const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  port: 3306,
  database: 'naprendszer'
});


app.get('/api/bolygok', (req, res) => {
  db.query('SELECT * FROM bolygok', (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Adatbázis hiba történt.' });
    }
    res.status(200).json(results);
  });
});


app.delete('/api/torles/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM bolygok WHERE bolygo_id = ?', [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Adatbázis hiba történt.' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Nincs ilyen bolygó az adatbázisban.' });
    }
    res.status(200).json({ message: 'Sikeres törlés!', result: result });
  });
});


app.post('/api/ujbolygo', (req, res) => {
  const b = req.body;

  if (!b.neve) {
    return res.status(400).json({ error: 'A név megadása kötelező!' });
  }

  
  const sql = `INSERT INTO bolygok
    (bolygo_id, neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  const adatok = [
    b.bolygo_id || null, b.neve, b.tipus_id, b.tomeg, b.egyenlitori_sugar,
    b.holdak_szama, b.nap_tavolsag, b.fold_tavolsag, b.leiras
  ];

  db.query(sql, adatok, (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Adatbázis hiba történt.' });
    }
    res.status(201).json({ message: 'Sikeres beszúrás!', result: result });
  });
});


app.get('/api/tipusok', (req, res) => {
  db.query('SELECT * FROM bolygo_tipusok', (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Adatbázis hiba történt.' });
    }
    res.status(200).json(results);
  });
});

app.listen(3000, () => {
  console.log('A szerver fut: http://localhost:3000');
});
