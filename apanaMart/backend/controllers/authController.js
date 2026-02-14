const express = require("express");
const connectDB = require("../database/userdb");

const bcrypt = require("bcrypt");

// create user logic
const signup = async (req, res) => {
  try {
    const db = await connectDB();
    const { name, email, gender, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    // check if email already exists
    const [userdb] = await db.execute("SELECT * FROM user WHERE email = ?", [email]);
    console.log(userdb);
  
    if (userdb.length > 0) {
      return res.status(400).json({ message: "Email already exists, Please sign In" });
    }

    // insert new user
    await db.execute(
      "INSERT INTO user (name, email, gender, password) VALUES (?, ?, ?, ?)",
      [name, email, gender, hashedPassword]
    );

    return res.status(201).json({ message: "Account created successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};






// login user logic
const login = async (req, res) => {
  try {
    const db = await connectDB();
    const { email, password } = req.body;

    // Get user by email
    const [userdb] = await db.execute("SELECT * FROM user WHERE email = ?", [email]);

    if (userdb.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = userdb[0];

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Success
    return res.status(200).json({ message: "Login successful" });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};


module.exports = { login, signup };
