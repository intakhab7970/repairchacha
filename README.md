# RepairChacha

Full-stack React/Vite and Express/MySQL doorstep laptop and computer repair platform.

## Requirements
- Node.js 20+
- MySQL 8+
- XAMPP or another local MySQL/MariaDB service

## Local setup
1. Install dependencies:
   ```sh
   npm install
   npm --prefix client install
   npm --prefix server install
   ```
2. Create `server/.env` from `server/.env.example` and use a strong `JWT_SECRET`.
3. Import the database:
   ```sh
   mysql -u root -p < server/schema.sql
   ```
4. Create the initial administrator:
   ```sh
   npm run db:admin
   ```
5. Start both applications:
   ```sh
   npm run dev
   ```

Open `http://localhost:5173`. The API runs at `http://localhost:5000` and `/api` is proxied by Vite.

The MySQL database name is `repairchacha_db`.

## Security notes
Do not commit `server/.env`. Set a strong JWT secret and unique administrator password. Configure TLS, HTTPS, restricted CORS, firewall rules and regular database backups before production use.
