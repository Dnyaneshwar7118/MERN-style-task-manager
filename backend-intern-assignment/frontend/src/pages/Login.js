import axios from "axios";
import { useState } from "react";
import "../styles/Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");

    const login = async () => {
        try {
            if (!email || !password) {
                setMsg("Please fill all fields");
                return;
            }

            const res = await axios.post(
                "http://localhost:5000/api/v1/auth/login",
                { email, password }
            );

            localStorage.setItem("token", res.data.token);
            setMsg("Login Successful");

            setTimeout(() => {
                window.location = "/dashboard";
            }, 1000);

        } catch (error) {
            setMsg(
                error.response?.data?.msg || "Login Failed"
            );
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <div className="login-top">
                    <h1 className="login-title">Welcome Back</h1>
                    <p className="login-subtitle">
                        Login to continue your dashboard
                    </p>
                </div>

                <div className="input-box">
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="login-input"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="input-box">
                    <input
                        type="password"
                        placeholder="Password"
                        className="login-input"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    className="login-btn"
                    onClick={login}
                >
                    Login
                </button>

                <p className="login-msg">{msg}</p>

                <p className="register-link">
                    Don't have an account?
                    <a href="/">Register</a>
                </p>

            </div>

        </div>
    );
}

export default Login;