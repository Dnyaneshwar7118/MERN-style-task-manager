const db = require("../config/db");

exports.getTasks = (req, res) => {
    db.query("SELECT * FROM tasks", (err, result) => {
        res.json(result);
    });
};

exports.addTask = (req, res) => {
    const { title } = req.body;

    db.query(
        "INSERT INTO tasks(title) VALUES(?)",
        [title],
        () => {
            res.json({ msg: "Task Added" });
        }
    );
};

exports.updateTask = (req, res) => {
    const { title } = req.body;

    db.query(
        "UPDATE tasks SET title=? WHERE id=?",
        [title, req.params.id],
        () => {
            res.json({ msg: "Updated" });
        }
    );
};

exports.deleteTask = (req, res) => {
    db.query(
        "DELETE FROM tasks WHERE id=?",
        [req.params.id],
        () => {
            res.json({ msg: "Deleted" });
        }
    );
};