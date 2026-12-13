# ✈️ Flight Operations Management System (SkyOps)

A full-stack web-based Flight Operations Management System developed to manage flights, passengers, and bookings efficiently.

## 📌 Project Overview

SkyOps is a web-based application designed to simplify flight operation management through an interactive dashboard and RESTful APIs.

The system allows users to manage flight information, passenger details, and flight bookings while providing user authentication and database integration.

## 🚀 Key Features

### ✈️ Flight Management
- Add new flights
- View flight details
- Update flight information
- Delete flights
- Validate departure and arrival times

### 👥 Passenger Management
- Add new passengers
- View passenger details
- Update passenger information
- Delete passenger records

### 🎫 Booking Management
- Create flight bookings
- View booking details
- Update bookings
- Delete bookings
- Manage passenger and flight relationships

### 🔐 User Authentication
- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Protected user profile API

### 📊 Dashboard
- Flight summary
- Passenger summary
- Booking summary
- User-friendly interface

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT, bcryptjs |
| API Testing | Postman |
| Development Tools | Visual Studio Code |
| Version Control | Git, GitHub |

## 📂 Project Structure

```text
flight-operations-system/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── routes/
│   │   ├── flights.js
│   │   ├── passengers.js
│   │   ├── bookings.js
│   │   └── users.js
│   │
│   ├── db.js
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/gayathma2004-afk/flight-operations-management-system.git
```

### 2. Navigate to the Project Folder

```bash
cd flight-operations-system
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add your database credentials and JWT secret:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=flight_operations_db
JWT_SECRET=your_secret_key
```

Replace the example values with your actual configuration.

**Important:** Never upload your `.env` file or real passwords to GitHub.

### 5. Configure MySQL Database

- Start your MySQL server.
- Create a database named `flight_operations_db`.
- Ensure the required database tables are created.

### 6. Start the Backend Server

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

### 7. Start the Frontend

Open another terminal in the project root directory.

Run:

```bash
npx http-server ./frontend -p 5502
```

Open the application in your browser:

```text
http://127.0.0.1:5502/index.html
```

## 🧪 API Testing

The RESTful APIs were tested using Postman.

The application provides API routes for:

- Flights
- Passengers
- Bookings
- Users and authentication

## 🎯 Project Objectives

- Develop practical full-stack web development skills.
- Understand RESTful API development.
- Implement CRUD operations.
- Integrate a MySQL relational database.
- Implement user authentication and authorization.
- Gain experience with Git and GitHub.

## 👩‍💻 Developer

**Gayathma Wickramarachchi**

Computer Science Undergraduate

GitHub: [gayathma2004-afk](https://github.com/gayathma2004-afk)

---

⭐ Thank you for visiting the SkyOps project!