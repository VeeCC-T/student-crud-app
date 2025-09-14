# 📚 Student CRUD Application  

A simple **Node.js + Express + MySQL** project that demonstrates CRUD (Create, Read, Update, Delete) operations for managing student records.  

---

## 🚀 Features
- Add new students (Create)  
- View all students (Read)  
- Update student details (Update)  
- Delete students (Delete)  
- MySQL database integration  

---

## 🛠️ Tech Stack
- **Node.js** (JavaScript runtime)  
- **Express.js** (server framework)  
- **MySQL** (database)  
- **MySQL2** (driver)  
- **Body-Parser** (middleware for handling JSON requests)  

---

## 📂 Project Structure
```
student-crud-app/
│── index.js          # Main server file
│── db.js             # MySQL database connection
│── routes/
│    └── students.js  # CRUD routes for students
│── package.json      # Project metadata and dependencies
│── requests.http     # Test API requests (for VS Code REST Client)
└── README.md         # Project documentation
```

---

## ⚙️ Setup & Installation

### 1. Clone the repo
```bash
git clone https://github.com/VeeCC-T/student-crud-app.git
cd student-crud-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure database
Open **db.js** and update with your MySQL credentials:
```js
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'YOUR_PASSWORD',
  database: 'student_db',
  port: 3306
});
```

### 4. Create database in MySQL
Run in MySQL Workbench:
```sql
CREATE DATABASE student_db;
USE student_db;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  age INT,
  grade VARCHAR(10)
);
```

### 5. Start the server
```bash
node index.js
```
Server will run at:  
👉 http://localhost:3000  

---

## 🧪 API Endpoints

| Method | Endpoint              | Description            |
|--------|-----------------------|------------------------|
| POST   | `/students`           | Add a new student      |
| GET    | `/students`           | Get all students       |
| PUT    | `/students/:id`       | Update student by ID   |
| DELETE | `/students/:id`       | Delete student by ID   |

### Example request (Add student)
```json
POST http://localhost:3000/students
Content-Type: application/json

{
  "name": "John Doe",
  "age": 20,
  "grade": "A"
}
```

---

## 🧑‍💻 Testing with VS Code (REST Client)
This repo includes a `requests.http` file.  
1. Install the **REST Client** extension in VS Code.  
2. Open `requests.http`.  
3. Click **Send Request** above any request to test API calls.  

---

## 📌 Future Improvements
- Add authentication (JWT)  
- Add frontend (React/Angular/Vue)  
- Pagination and search  
