const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB =
  require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());


// Routes

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);



app.use(
  "/api/grocery",
  require("./routes/groceryRoutes")
);

app.use(
  "/api/dashboard",
  require("./routes/dashboardRoutes")
);

// Test Route

app.get("/", (req, res) => {
  res.send(
    "Smart Grocery API Running"
  );
});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});