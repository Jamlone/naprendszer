CREATE DATABASE IF NOT EXISTS naprendszer CHARACTER SET utf8 COLLATE utf8_hungarian_ci;
USE naprendszer;

DROP TABLE IF EXISTS bolygok;
DROP TABLE IF EXISTS bolygo_tipusok;

CREATE TABLE bolygo_tipusok (
  tipus_id INT AUTO_INCREMENT PRIMARY KEY,
  tipus_neve VARCHAR(255)
);

CREATE TABLE bolygok (
  bolygo_id INT AUTO_INCREMENT PRIMARY KEY,
  neve VARCHAR(255),
  tipus_id INT,
  tomeg FLOAT,
  egyenlitori_sugar FLOAT,
  holdak_szama INT,
  nap_tavolsag FLOAT,
  fold_tavolsag FLOAT,
  leiras TEXT,
  FOREIGN KEY (tipus_id) REFERENCES bolygo_tipusok(tipus_id)
);

INSERT INTO bolygo_tipusok (tipus_neve) VALUES
('Föld típusú bolygó'), ('Gázóriás'), ('Jégóriás'), ('Törpebolygó');

-- Ha megvan a vizsgán kapott db mappa, inkább annak a mintaadatait használd!
INSERT INTO bolygok (neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras) VALUES
('Merkúr', 1, 0.055, 0.383, 0, 0.39, 0.61, 'A Merkúr a Naprendszernek a Naphoz legközelebb lévő bolygója.'),
('Vénusz', 1, 0.815, 0.949, 0, 0.72, 0.28, 'A Vénusz a Naptól számított második bolygó, a földhöz hasonló méretű.'),
('Föld', 1, 1, 1, 1, 1, 0, 'A Föld a harmadik bolygó a Naptól, és az egyetlen ismert hely, ahol élet van.'),
('Mars', 1, 0.107, 0.533, 2, 1.52, 0.52, 'A Mars a Naprendszer negyedik bolygója, a vörös bolygó néven ismert.'),
('Jupiter', 2, 317.899, 11.209, 79, 5.2, 4.2, 'A Jupiter a Naptól számított ötödik bolygó, egy gázóriás.'),
('Szaturnusz', 2, 95.16, 9.449, 82, 9.58, 8.58, 'A Szaturnusz a hatodik bolygó a Naptól, jellegzetes gyűrűivel.'),
('Neptunusz', 3, 17.147, 3.883, 14, 30.05, 29.05, 'A Neptunusz a nyolcadik bolygó, ismert erős szelei és hideg légköre miatt.'),
('Uránusz', 3, 14.536, 4.007, 27, 19.2, 18.2, 'Az Uránusz a hetedik bolygó, a Naptól számított harmadik gázóriás.'),
('Pluto', 4, 0.0021, 0.19, 5, 39.86, 38.86, 'A Pluto a Naprendszer második legnagyobb törpebolygója.'),
('Erisz', 4, 0.228, 0.228, 1, 66.17, 65.17, 'Az Erisz a Naprendszer legnagyobb törpebolygója.');
