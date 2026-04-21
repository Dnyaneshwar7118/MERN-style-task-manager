import axios from "axios";
import { useState } from "react";
import "../styles/Register.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");

    const registerUser = async () => {
        try {
            if (!name || !email || !password) {
                setMsg("Please fill all fields");
                return;
            }

            const res = await axios.post(
                "http://localhost:5000/api/v1/auth/register",
                {
                    name,
                    email,
                    password
                }
            );

            setMsg(res.data.msg);

            setTimeout(() => {
                window.location = "/";
            }, 1500);

        } catch (error) {
            setMsg(
                error.response?.data?.msg || "Registration Failed"
            );
        }
    };

    return (
        <div className="register-page">

            <div className="register-card">

                <div className="logo-box">
                    <h1 className="logo-text">Create Account</h1>
                    <p className="subtitle">
                        Join and manage your tasks easily
                    </p>
                </div>

                <div className="input-group">
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="register-input"
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="register-input"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <input
                        type="password"
                        placeholder="Password"
                        className="register-input"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    className="register-btn"
                    onClick={registerUser}
                >
                    Register
                </button>

                <p className="message-text">{msg}</p>

                <p className="login-link">
                    Already have an account?
                    <a href="/login"> Login</a>
                </p>

            </div>

        </div>
    );
}

export default Register;