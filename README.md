# 🏥 MedFarm+ Online Pharmacy

A modern full-stack online pharmacy platform with an AI assistant for recommending medications based on symptoms.

---

## 🌟 Features

### 👤 User Features
- 🛒 Product catalog with category filtering  
- 🔍 Smart medication search  
- 🛍️ Shopping cart with quantity management  
- 💳 Order checkout (delivery & payment selection)  
- 🤖 AI assistant for symptom-based recommendations  
- 📦 Order history  

### 👑 Admin Features
- 📊 Dashboard with statistics  
- 📝 Product management (create, edit, delete)  
- 📦 Order management  
- 👥 User overview  

---

## 🏗️ Project Structure

```
medfarm-backend/
├── models/              # MongoDB models
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
├── routes/              # API routes
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   ├── adminRoutes.js
│   └── aiRoutes.js
├── controllers/         # Business logic
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   ├── orderController.js
│   ├── adminController.js
│   └── aiController.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── config/
│   └── database.js
├── utils/
│   └── seedDatabase.js
├── public/              # Frontend
│   └── index.html
├── server.js
├── package.json
├── .env
└── README.md
```

---

## 🚀 Installation & Setup

### 1️⃣ Requirements

- Node.js (>=14)
- MongoDB (local or MongoDB Atlas)

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Configure environment variables

Create a `.env` file:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/medfarm
JWT_SECRET=your_secret_key_here
```

---

### 4️⃣ Start MongoDB (if local)

```bash
mongod
```

---

### 5️⃣ Run the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

---

### 6️⃣ Open in browser

```
http://localhost:3000
```

---

## 🔐 Test Accounts

### 👑 Admin
Email: `admin@medfarm.kz`  
Password: `admin123`

### 👤 User
Email: `user@example.com`  
Password: `user123`

---

## 🔧 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Role-Based Access Control
- Vanilla JavaScript
- AI Assistant Integration

---

## 📌 API Endpoints Overview

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Products
- `GET /api/products`
- `POST /api/products` (Admin)
- `PUT /api/products/:id` (Admin)
- `DELETE /api/products/:id` (Admin)

### Cart
- `GET /api/cart`
- `POST /api/cart`
- `PUT /api/cart/:productId`
- `DELETE /api/cart/:productId`

### Orders
- `POST /api/orders`
- `GET /api/orders`
- `PUT /api/orders/:id/status` (Admin)

### Admin
- `GET /api/admin/stats`

### AI Assistant
- `POST /api/ai`

---

## ❤️ About

MedFarm+ is designed as a scalable full-stack pharmacy system with clean architecture, secure authentication, and AI-powered assistance.

---

**Developed with ❤️ for MedFarm+**
