# 🌿 StockLeaf – Smart Grocery List & Inventory Manager

## 📌 Project Overview

StockLeaf is a full-stack inventory management application designed to help users manage grocery stock efficiently.

The system enables users to:

* Track grocery inventory
* Monitor stock levels
* Receive low-stock alerts
* Track product expiry dates
* Search inventory items
* Update quantities dynamically
* Manage grocery records through a modern dashboard

This project demonstrates practical Full Stack Development skills using the MERN Stack.

---

## 🚀 Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes

### Inventory Management

* Add Grocery Items
* View Inventory
* Search Items
* Update Quantity
* Delete Items
* Category Management

### Alerts

* Low Stock Detection
* Expiry Date Tracking
* Inventory Monitoring

### Dashboard

* Total Inventory Count
* Low Stock Count
* Expiring Items Count

---

## 🛠 Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* CSS3

### Backend

* Node.js
* Express.js
* JWT Authentication

### Database

* MongoDB Atlas
* Mongoose

---

## 📂 Project Structure
```
StockLeaf/

├── client/

│ ├── src/

│ ├── components/

│ ├── pages/

│ ├── services/

│ └── package.json

│

├── server/

│ ├── controllers/

│ ├── models/

│ ├── routes/

│ ├── middleware/

│ ├── config/

│ └── package.json

│

├── README.md

└── .gitignore
```
---

## ⚙️ Installation

### Clone Repository

git clone <repository-url>

cd StockLeaf

---

### Backend Setup

cd server

npm install

Create .env file

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

Run Backend

npm run dev

---

### Frontend Setup

cd client

npm install

npm run dev

---

## 🔗 API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

---

### Grocery Management

GET /api/grocery

POST /api/grocery

PUT /api/grocery/:id

DELETE /api/grocery/:id

PUT /api/grocery/increase/:id

PUT /api/grocery/decrease/:id

---

### Dashboard

GET /api/dashboard

---



## 🎯 Learning Outcomes

This project demonstrates:

* MERN Stack Development
* REST API Development
* MongoDB Database Design
* JWT Authentication
* CRUD Operations
* React State Management
* Inventory Management Logic
* Full Stack Integration

---

## 👨‍💻 Future Enhancements

* Barcode Scanner
* Receipt Scanner
* OCR Integration
* Family Shared Grocery Lists
* PWA Support
* Push Notifications
* AI Restock Prediction
* Email Alerts
* Analytics Dashboard

---

