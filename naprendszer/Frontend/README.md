# Naprendszer – React frontend

1. Backend indítása (külön mappában): `npm install && npm start`  → http://localhost:3000
2. Frontend:
   ```
   npm install
   npm run dev
   ```
   Megnyitás: http://localhost:5173

A backend címe az `src/model/api.js` fájlban van (alapértelmezett: http://localhost:3000/api),
vagy felülírható egy `.env` fájlban: `VITE_API_URL=http://localhost:3000/api`

Útvonalak: `/`, `/bolygok`, `/hozzaadas`, `/bolygotorles`

Szerkezet (MVC):
- `src/model/` – REST API hívások
- `src/controller/` – állapot és üzleti logika (hookok)
- `src/view/` – megjelenítés (komponensek)
