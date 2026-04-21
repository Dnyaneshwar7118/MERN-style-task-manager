const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    const { name, email, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    db.query(
        "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
        [name, email, hash, "user"],
        (err) => {
            if (err) return res.status(400).json({ msg: "User Exists" });

            res.json({ msg: "Registered Successfully" });
        }
    );
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        async (err, result) => {
            if (result.length == 0)
                return res.status(404).json({ msg: "User Not Found" });

            const user = result[0];

            const match = await bcrypt.compare(password, user.password);

            if (!match) return res.status(401).json({ msg: "Wrong Password" });

            const token = jwt.sign(
                { id: user.id, role: user.role },
                "secretkey",
                { expiresIn: "1d" }
            );

            res.json({ token });
        }
    );
};