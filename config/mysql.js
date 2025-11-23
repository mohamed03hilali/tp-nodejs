const mysql = require('mysql2');

const mysqlConnection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root', 
  database: 'tpdb'
});

mysqlConnection.connect(err => {
  if (err) {
    console.error("Erreur MySQL:", err);
  } else {
    console.log("✅ Connecté à MySQL");
  }
});

module.exports = mysqlConnection;
