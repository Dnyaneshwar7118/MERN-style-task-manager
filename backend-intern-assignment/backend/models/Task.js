const db = require("../config/db");

// Get all tasks
exports.getAllTasks = (callback) => {
    db.query("SELECT * FROM tasks", callback);
};

// Get task by id
exports.getTaskById = (id, callback) => {
    db.query("SELECT * FROM tasks WHERE id = ?", [id], callback);
};

// Create task
exports.createTask = (title, callback) => {
    db.query("INSERT INTO tasks(title) VALUES(?)", [title], callback);
};

// Update task
exports.updateTask = (id, title, callback) => {
    db.query("UPDATE tasks SET title=? WHERE id=?", [title, id], callback);
};

// Delete task
exports.deleteTask = (id, callback) => {
    db.query("DELETE FROM tasks WHERE id=?", [id], callback);
};