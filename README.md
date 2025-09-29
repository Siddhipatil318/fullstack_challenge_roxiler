
# FullStack Intern Coding Challenge - React + Express + MySQL Scaffold
This scaffold provides a starting implementation using:
- Frontend: React (create-react-app style)
- Backend: Express.js + Sequelize (MySQL / mysql2)
- Auth: JWT, password hashing with bcrypt
- Models: User, Store, Rating

**Important:** This is sample code to run locally for the coding challenge. Replace secrets and secure the app before production.

## Run (developer machine)
1. Install MySQL and create a database (example: fs_challenge)
2. Backend:
   - cd backend
   - copy `.env.example` to `.env` and update DB credentials
   - npm install
   - run `node src/app.js` (it will auto-sync models to DB)
3. Frontend:
   - cd frontend
   - npm install
   - npm start

