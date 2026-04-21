import axios from "axios";
import { useEffect, useState } from "react";
import "../styles/Dashboard.css";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [msg, setMsg] = useState("");

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                window.location = "/";
                return;
            }

            const res = await axios.get(
                "http://localhost:5000/api/v1/tasks",
                {
                    headers: {
                        authorization: token
                    }
                }
            );

            setTasks(res.data);

        } catch (error) {
            setMsg("Please login again");
            localStorage.removeItem("token");
        }
    };

    const addTask = async () => {
        try {
            if (title.trim() === "") {
                setMsg("Please enter task");
                return;
            }

            const token = localStorage.getItem("token");

            await axios.post(
                "http://localhost:5000/api/v1/tasks",
                { title },
                {
                    headers: {
                        authorization: token
                    }
                }
            );

            setTitle("");
            setMsg("Task Added Successfully");
            fetchTasks();

        } catch (error) {
            setMsg("Unable to add task");
        }
    };

    const deleteTask = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `http://localhost:5000/api/v1/tasks/${id}`,
                {
                    headers: {
                        authorization: token
                    }
                }
            );

            setMsg("Task Deleted");
            fetchTasks();

        } catch (error) {
            setMsg("Delete failed");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        window.location = "/";
    };

    return (
        <div className="dashboard-container">

            <div className="dashboard-header">
                <h1 className="dashboard-title">My Dashboard</h1>
                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>
            </div>

            <div className="task-box">
                <input
                    type="text"
                    placeholder="Write your task..."
                    value={title}
                    className="task-input"
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button className="add-btn" onClick={addTask}>
                    Add Task
                </button>

                <p className="message">{msg}</p>
            </div>

            <h2 className="section-title">Your Tasks</h2>

            {tasks.length === 0 ? (
                <div className="empty-card">
                    <p>No Tasks Found</p>
                </div>
            ) : (
                tasks.map((task) => (
                    <div key={task.id} className="task-card">
                        <span className="task-text">{task.title}</span>

                        <button
                            className="delete-btn"
                            onClick={() => deleteTask(task.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}

        </div>
    );
}

export default Dashboard;