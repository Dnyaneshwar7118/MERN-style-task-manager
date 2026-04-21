const db = require("../config/db");

// Create new user
exports.createUser = (name, email, password, role, callback) => {
    const sql =
        "INSERT INTO users(name, email, password, role) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, password, role], callback);
};

// Find user by email
exports.findByEmail = (email, callback) => {
    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], callback);
};

// Find user by id
exports.findById = (id, callback) => {
    const sql = "SELECT id, name, email, role FROM users WHERE id = ?";

    db.query(sql, [id], callback);
};