<img width="941" height="636" alt="Add vehicle" src="https://github.com/user-attachments/assets/fc6f99a1-5f43-4cf7-b943-d764aed52a08" />
<img width="903" height="641" alt="home" src="https://github.com/user-attachments/assets/5516a129-91d0-4788-b25c-6ca6bd696607" />
<img width="1083" height="608" alt="search" src="https://github.com/user-attachments/assets/8a0ad5ae-f7c5-4109-8b66-03be599ce9d3" />
<img width="1013" height="640" alt="available" src="https://github.com/user-attachments/assets/676f2f49-467a-47f3-b67e-b9aad12ce67e" />
<img width="1100" height="564" alt="allbookings" src="https://github.com/user-attachments/assets/b8b90a47-ba6f-41dd-9335-7ec51e5ce65d" />


````markdown
# 🚚 Logistics Vehicle Booking System

A full-stack MERN application for managing logistics and vehicle bookings.  
This project includes both a **server (Node.js + Express + MongoDB)** and a **client (React + TypeScript)**.

---

## 📦 Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS  
- **Backend:** Node.js, Express, TypeScript, Mongoose  
- **Database:** MongoDB (Atlas)  
- **Others:** Axios, React-Toastify, Git  

---

## ⚙️ Prerequisites
Before you start, make sure you have:
- [Node.js](https://nodejs.org/) (>= 18.x recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A running MongoDB instance (Atlas or local)  
- Git

---

## 🔑 Environment Variables
The `.env` file is already included.  
It contains values like:
```env
PORT=8000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net
````

Update these values as per your setup.

---

## 🚀 Getting Started

### 1. Clone the Repository

```sh
git clone https://github.com/Kashifraza1208/logistic-booking-system.git
cd logistic-booking-system
```

### 2. Setup the Server

```sh
cd server
npm install
```

Run the development server:

```sh
npm run dev
```

Build and run production:

```sh
npm run build
npm start
```

---

### 3. Setup the Client

```sh
cd ../client
npm install
```

Run the development client:

```sh
npm run dev
```

Build for production:

```sh
npm run build
```

---

## 🧪 Testing with Postman

You can test APIs using **Postman**. Example request for adding a vehicle:

**POST** `http://localhost:8000/api/vehicles`

```json
{
  "name": "Tata Truck",
  "capacityKg": 12000,
  "tyres": 10
}
```

---

## 📂 Project Structure

```
logistic-booking-system/
│── client/        # React frontend
│── server/        # Express + TypeScript backend
│── .gitignore
│── README.md
```

---

## ✨ Features

* Add and manage vehicles
* Search for available vehicles based on requirements
* Error handling & validation
* MongoDB integration
* Clean TypeScript setup for both frontend and backend

