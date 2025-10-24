# 🌍 Social Organization Platform (MERN Stack)

A **full-stack MERN (MongoDB, Express.js, React.js, Node.js)** project designed to connect **NGOs, volunteers, and social organizations**.  
Admins can manage volunteers, projects, and NGOs, while users can register as individuals or NGO representatives.

---

## 🚀 Features

### 👨‍💼 Admin Panel
- Add, update, and delete volunteers.
- Manage NGO registrations.
- Create and assign social projects.
- Dashboard with total NGOs, volunteers, and projects.

### 🏢 NGO Functionality
- Register as an NGO and manage profile.
- Create and view assigned projects.
- View and recruit volunteers.
- Authentication system for secure login.

### 🙋 Individual (Volunteer)
- Sign up and log in as a volunteer.
- Join available projects.
- View assigned tasks and project progress.

### 🔐 Authentication & Roles
- Role-based authentication (Admin / NGO / Volunteer).
- Secure login using JWT (JSON Web Token).
- Passwords encrypted with bcrypt.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React.js, Axios, React Router, TailwindCSS / Bootstrap / Material UI |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB|
| **Authentication** | JWT, bcrypt |

---

## 📁 Project Structure

social-organization/
│
├── client/ # React Frontend
│ ├── public/
│ └── src/
│ ├── assets/
│ ├── components/
│ ├── view/
│ ├── container/
│ └── App.js
│
├── server/ # Express Backend
│ ├── config/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ └── app.js
│
├── .env
├── package.json
└── README.md

---

## ⚙️ Installation and Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/social-organization.git

Frontend → http://localhost:3000

Backend → http://localhost:5000


🧰 Tools Used
VS Code – development

Postman – API testing

MongoDB Atlas – database hosting

GitHub – version control

🧑‍💻 Contributors
AQ Khan – Developer
