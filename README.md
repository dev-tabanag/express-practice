# 🔐 Full-Stack Authentication System

A modern authentication system built with **React.js** (frontend) and **Express.js** (backend), featuring user management, JWT authentication, and a clean, responsive UI.

---

## 📚 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
  - [Backend Setup](#1-backend-setup-expressjs)
  - [Frontend Setup](#2-frontend-setup-reactjs--vite)
- [Environment Variables](#-environment-variables)
- [Running the Application](#-running-the-application)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Protected routes and role-based access
- ✅ Password encryption with bcrypt
- ✅ Redux state management
- ✅ Responsive UI with Tailwind CSS
- ✅ User dashboard with CRUD operations
- ✅ Secure logout functionality

---

## 🛠️ Tech Stack

### **Frontend**
| Technology | Purpose |
|------------|---------|
| React.js | UI Library |
| Vite | Build Tool & Dev Server |
| Tailwind CSS | Styling Framework |
| Redux Toolkit | State Management |
| React Router DOM | Client-side Routing |
| Axios | HTTP Requests |

### **Backend**
| Technology | Purpose |
|------------|---------|
| Express.js | Web Framework |
| Node.js | Runtime Environment |
| MySQL2 | Database |
| Drizzle ORM | Database ORM |
| JSON Web Token | Authentication |
| Bcrypt | Password Hashing |
| CORS | Cross-Origin Requests |
| Dotenv | Environment Variables |
| Nodemon | Auto-restart Server |

---

## 📋 Prerequisites

Before starting, make sure you have these installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MySQL** (v8 or higher) - [Download here](https://www.mysql.com/downloads/)
- **Git** - [Download here](https://git-scm.com/)

Check your installations:
```bash
node --version
npm --version
mysql --version
```

---

## 🚀 Installation

### **Step 1: Clone the Repository**
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

### **1. Backend Setup (Express.js)**

#### **Navigate to backend directory**
```bash
cd backend
```

#### **Initialize Node.js project** (if not already initialized)
```bash
npm init -y
```

#### **Install dependencies**
```bash
npm install express mysql2 drizzle-orm jsonwebtoken bcrypt cors dotenv
```

#### **Install development dependencies**
```bash
npm install -D nodemon
```

#### **Update `package.json` scripts**
Add these scripts to your `package.json`:
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

#### **Create `.env` file**
Create a `.env` file in the backend root directory:
```env
# Server Configuration
PORT=5000

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=your_database_name

# JWT Secret Key (use a random, secure string)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

#### **Set up MySQL Database**

1. **Login to MySQL:**
```bash
mysql -u root -p
```

2. **Create database:**
```sql
CREATE DATABASE your_database_name;
USE your_database_name;
```

3. **Run migrations or create tables** (if using Drizzle):
```bash
npm run db:push
```

Or create tables manually based on your schema.

#### **Test the backend**
```bash
npm run dev
```

You should see:
```
Server running on http://localhost:5000
```

---

### **2. Frontend Setup (React.js + Vite)**

#### **Navigate to project root** (if you're still in backend folder)
```bash
cd ..
```

#### **Create Vite + React app**
```bash
npm create vite@latest frontend -- --template react
cd frontend
```

#### **Install dependencies**
```bash
npm install
```

#### **Install additional packages**
```bash
npm install axios react-router-dom @reduxjs/toolkit react-redux
```

#### **Install Tailwind CSS**

1. **Install Tailwind and its dependencies:**
```bash
npm install -D tailwindcss postcss autoprefixer
```

2. **Initialize Tailwind configuration:**
```bash
npx tailwindcss init -p
```

3. **Configure `tailwind.config.js`:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

4. **Add Tailwind directives to `src/index.css`:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### **Create `.env` file** (optional)
Create a `.env` file in the frontend root:
```env
VITE_API_URL=http://localhost:5000/api
```

#### **Test the frontend**
```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## 🔑 Environment Variables

### **Backend** (`backend/.env`)
```env
# Server Port
PORT=5000

# MySQL Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=auth_db

# JWT Secret (IMPORTANT: Change this to a random secure string!)
JWT_SECRET=your_random_secret_key_min_32_characters
```

> **⚠️ Security Note:** Never commit your `.env` file to GitHub! Add it to `.gitignore`

### **Frontend** (`frontend/.env`)
```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api
```

---

## ▶️ Running the Application

### **Start Backend Server**
```bash
cd backend
npm run dev
```

**Backend runs on:** `http://localhost:5000`

### **Start Frontend Development Server**

Open a **new terminal window**:
```bash
cd frontend
npm run dev
```

**Frontend runs on:** `http://localhost:5173`

### **Access the Application**

Open your browser and go to: **http://localhost:5173**

---

## 📁 Project Structure
```
project-root/
│
├── backend/                    # Express.js Backend
│   ├── controllers/            # Request handlers
│   ├── services/               # Business logic
│   ├── routes/                 # API routes
│   ├── config/                 # Database config
│   ├── middleware/             # Custom middleware
│   ├── .env                    # Environment variables (DON'T COMMIT!)
│   ├── .gitignore              # Git ignore file
│   ├── package.json            # Backend dependencies
│   └── server.js               # Entry point
│
└── frontend/                   # React.js Frontend
    ├── src/
    │   ├── components/         # Reusable components
    │   │   └── layouts/        # Layout components (Header, etc.)
    │   ├── pages/              # Page components
    │   │   ├── auth/           # Login, Register
    │   │   └── crud/           # Dashboard, etc.
    │   ├── store/              # Redux store
    │   │   └── slices/         # Redux slices
    │   ├── services/           # API services (Axios)
    │   ├── App.jsx             # Main app component
    │   ├── main.jsx            # Entry point
    │   └── index.css           # Global styles (Tailwind)
    ├── .env                    # Environment variables (DON'T COMMIT!)
    ├── .gitignore              # Git ignore file
    ├── package.json            # Frontend dependencies
    ├── tailwind.config.js      # Tailwind configuration
    └── vite.config.js          # Vite configuration
```

---

## 🌐 API Endpoints

### **Authentication**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/register` | Register new user | ❌ |
| POST | `/api/login` | Login user | ❌ |
| POST | `/api/validate` | Validate JWT token | ✅ |

### **Users**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/users` | Get all users | ✅ |

---

## 🔧 Available Scripts

### **Backend**
```bash
npm run dev      # Start development server with nodemon (auto-restart)
npm start        # Start production server
```

### **Frontend**
```bash
npm run dev      # Start Vite development server
npm run build    # Build for production
npm run preview  # Preview production build locally
```

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch
```bash
   git checkout -b feature/AmazingFeature
```
3. **Commit** your changes
```bash
   git commit -m 'Add some AmazingFeature'
```
4. **Push** to the branch
```bash
   git push origin feature/AmazingFeature
```
5. **Open** a Pull Request

---

## 📝 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

---

## ⭐ Show your support

Give a ⭐️ if this project helped you!
