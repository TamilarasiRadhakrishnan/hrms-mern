# hrms-mern
Human Resource Management System
# Human Resource Management System (HRMS)

A **full-stack Human Resource Management System** built with the **MERN stack** (MongoDB, Express, React, Node.js) with authentication, employee/team management, and logging.

---

## Features

- User authentication (organisation-based login)
- CRUD operations for employees and teams
- Employee ↔ Team many-to-many assignments
- Activity logging (login/logout, create/update/delete, team assignments)
- Responsive frontend built with React.js
- Secure backend built with Node.js and Express
- Data persisted in MongoDB

---

## Technologies

- **Frontend:** React.js, Axios
- **Backend:** Node.js, Express.js, JWT authentication, bcrypt
- **Database:** MongoDB
- **ORM/ODM:** Mongoose
- **Environment Management:** dotenv
- **Version Control:** Git, GitHub

---

## Project Structure

hrms-mern/
├─ backend/
│ ├─ controllers/
│ ├─ middlewares/
│ ├─ models/
│ ├─ routes/
│ ├─ index.js
│ └─ db.js
├─ frontend/
│ ├─ src/
│ │ ├─ pages/
│ │ ├─ components/
│ │ └─ services/
│ └─ package.json
├─ .gitignore
└─ README.md

yaml
Copy code

---

## Setup & Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/TamilarasiRadhakrishnan/hrms-mern.git
cd hrms-mern
2. Backend Setup
bash
Copy code
cd backend
npm install
Create a .env file in backend/:

ini
Copy code
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
Run backend server:

bash
Copy code
npm start
3. Frontend Setup
bash
Copy code
cd ../frontend
npm install
npm start
Frontend runs on http://localhost:3000

