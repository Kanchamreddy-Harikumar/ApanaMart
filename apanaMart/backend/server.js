// server.js  : create a server to listen on a port
const app = require("./app");
const connectDB = require("./database/userdb");

const PORT = 3000;

const startServer = async () => {
  try {
    const db = await connectDB(); //  async connection happens here

    app.listen(PORT, () => {
      console.log("Server running on port", PORT);
    });
  } catch (err) {
    console.error("Server not started because DB failed");
  }
};

startServer();


