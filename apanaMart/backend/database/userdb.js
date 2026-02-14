const mysql = require("mysql2/promise");

let db; // will store the connected DB

const connectDB = async () => {
  try {
    db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "H@ri2001",
      database: "userdb"
    });

    console.log("Database connected");
    return db;
  } catch (err) {
    console.error("DB connection failed:", err);
    throw err;
  }
};

module.exports = connectDB;


