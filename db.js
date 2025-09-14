const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // or your MySQL username
  password: 'GodfavorIwuese97$',  // leave empty '' if you never set one
  database: 'student_db',
  port: 3306          // default MySQL port
});

db.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    return;
  }
  console.log('✅ Connected to MySQL database');
});

module.exports = db;
