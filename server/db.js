// server/db.js
// const mysql = require('mysql2');
// const conn = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'Ishu@123', 
//   database: 'triptales_db'
// });

// conn.connect((err) => {
//   if (err) throw err;
//   console.log('✅ MySQL Connected');
// });

//module.exports = conn;
const mysql = require('mysql2');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Ishu@123',
  database: 'triptales_db',
});

module.exports = con.promise(); 
