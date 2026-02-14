// app.js: set up the Express application with routes, middleware, etc.
const express = require("express");
const cors = require("cors");
const app = express();

const authRoutes = require("./routes/authRoutes");

// const userRoutes = require("./routes/userRoutes");
// const dashboardRoutes = require("./routes/dashboardRoutes");

app.use(express.json());
app.use(cors());


app.use("/auth", authRoutes);
app.use(express.static("public"));
// app.use("/users", userRoutes);
// app.use("/dashboard", dashboardRoutes);

module.exports = app;


// server setup not required database connection is handled in separate files

