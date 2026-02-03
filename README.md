# HRMS Lite – Frontend

## 📌 Project Overview

This is the **frontend application** for **HRMS Lite**, a lightweight Human Resource Management System.
It provides a clean and user-friendly interface for managing employees and tracking daily attendance.

The frontend is built using **React**, communicates with a live **Django REST API**, and is deployed as a production-ready web application.

---

## 🚀 Features

### Employee Management

* Add new employees
* View all employees
* Delete employees
* Form validation and error handling

### Attendance Management

* Mark daily attendance (Present / Absent)
* Update attendance for the same employee and date
* View attendance records per employee

### UI & UX

* Clean, professional layout
* Reusable components
* Loading states
* Empty states
* Error messages for failed API calls
* Responsive design

---

## 🛠 Tech Stack

* **Frontend Framework**: React (Create React App)
* **HTTP Client**: Axios
* **Styling**: CSS
* **Deployment**: Netlify
* **Backend Integration**: Django REST Framework (Live API)

---

## 📂 Project Structure

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── EmployeeList.js
│   │   ├── AttendanceList.js
│   │   └── AddEmployee.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

---

## 🔗 API Configuration

The frontend connects to the live backend using Axios.

**`src/services/api.js`**

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "https://hrbackend-35he.onrender.com/api/",
});

export default api;
```

---

## ▶️ Run Frontend Locally

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Start development server

```bash
npm start
```

The app will run at:

```
http://localhost:3000/
```

---

## 🌐 Live Application URL

```
https://hrlightfrontend.netlify.app/
```

---

## 🔄 Frontend–Backend Flow

1. User performs an action (add employee / mark attendance)
2. React sends API request to Django backend
3. Backend processes data and responds
4. UI updates based on response

---

## ⚠️ Assumptions & Limitations

* No authentication (single admin user)
* Internet connection required to access live backend
* Minimal UI animations to keep focus on functionality

---

## ✅ Status

* Frontend deployed successfully
* Connected to live backend
* Core features implemented and tested
* Ready for evaluation

---

## 📌 Submission Links

* **Frontend**: [https://hrlightfrontend.netlify.app/](https://hrlightfrontend.netlify.app/)
* **Backend**: [https://hrbackend-35he.onrender.com/](https://hrbackend-35he.onrender.com/)
* **GitHub Repository**: *(Add your repository link here)*


