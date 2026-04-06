#  Finance Data Processing & Access Control Backend




##   Video demonstration by me link below 

https://drive.google.com/file/d/1L5KzME1eQkZgB4xqM4d80jV5_-QrYj_8/view?usp=sharing

##   Project Overview

This project is a backend system for a finance dashboard application. It allows different types of users to manage and access financial records based on their roles.

The system demonstrates:

* Clean backend architecture (MVC pattern)
* Role-Based Access Control (RBAC)
* Financial data management (CRUD operations)
* Aggregated dashboard analytics
* API security and validation practices

---

##   Key Features

###   User Management

* Register and login users
* Role-based system:

  * **Viewer** → Can only view data
  * **Analyst** → Can view records + analytics
  * **Admin** → Full access (CRUD + user management)
* Active/Inactive user handling

---

###   Financial Records

* Create, update, delete financial records
* Fields include:

  * Amount
  * Type (income / expense)
  * Category
  * Date
  * Notes
* Filter records by:

  * Type
  * Category

---

###  Dashboard Analytics (Aggregation)

* Total income
* Total expenses
* Net balance
* Category-wise spending

---

###  Security & Access Control

* JWT-based authentication
* Middleware-based authorization (RBAC)
* Protected routes

---

###  Additional Features

* Pagination support
* Rate limiting
* Clean API structure

---

##  Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB**
* **Mongoose**
* **JWT (Authentication)**
* **bcryptjs (Password hashing)**
* **express-rate-limit (Security)**

---

##  Project Structure

```
/src
  /controllers
  /models
  /routes
  /middlewares
  /config
app.js
server.js
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd project-folder
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create .env file

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Start the server

```bash
npm start
```

Server will run on:

```
http://localhost:8000
```

---

##  Authentication Flow

1. User registers
2. User logs in
3. Server returns JWT token
4. Token is sent in headers:

```http
Authorization: Bearer <token>
```

---

##  API Endpoints

###  Auth Routes

#### Register

```
POST /api/users/register
```

**Body:**

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}
```

---

#### Login

```
POST /api/users/login
```

**Response:**

```json
{
  "token": "JWT_TOKEN"
}
```

---

###  Record Routes

#### Create Record (Admin only)

```
POST /api/records
```

---

#### Get Records (Admin, Analyst)

```
GET /api/records
```

**Query Params:**

```
?type=expense&category=food&page=1&limit=10
```

---

#### Update Record (Admin)

```
PATCH /api/records/:id
```

---

#### Delete Record (Admin)

```
DELETE /api/records/:id
```

---

###  Dashboard Routes

#### Summary

```
GET /api/dashboard/summary
```

**Response:**

```json
{
  "totalIncome": 50000,
  "totalExpense": 20000,
  "netBalance": 30000
}
```

---

#### Category-wise Summary

```
GET /api/dashboard/category
```

**Response:**

```json
[
  { "_id": "food", "total": 5000 },
  { "_id": "rent", "total": 10000 }
]
```

---

##  Filtering & Pagination

Example:

```
GET /api/records?type=expense&category=food&page=1&limit=5
```

* `page` → current page
* `limit` → number of records per page

---

##  Rate Limiting

* Limits requests to **100 requests per 15 minutes**
* Protects API from abuse

---

##  Error Handling

* Proper HTTP status codes are used
* Handles:

  * Invalid credentials
  * Unauthorized access
  * Missing data

---

##  Design Decisions

* MVC architecture used for clean separation
* RBAC implemented via middleware for scalability
* Aggregation used for efficient dashboard queries
* MongoDB chosen for flexibility and speed

---

##   Assumptions

* Categories are predefined
* Authentication is required for all protected routes
* Each user accesses only their own records

---

##  Future Improvements

* Add Swagger API documentation
* Add unit & integration tests
* Implement refresh tokens
* Add soft delete functionality

---

##   Author

Developed as part of backend assessment assignment.
 