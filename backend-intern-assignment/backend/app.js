const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { swaggerUi, specs } = require("./swagger");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/tasks", require("./routes/taskRoutes"));

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});