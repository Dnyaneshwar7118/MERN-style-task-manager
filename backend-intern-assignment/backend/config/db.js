const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "dnyanu@7118",
    database: "intern_project"
});

db.connect((err) => {
    if (err) throw err;
    console.log("MySQL Connected");
});

module.exports = db;