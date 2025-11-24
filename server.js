const express = require("express");
const connectDb = require("./config/db");
require("dotenv").config();
const auth = require("./routes/auth");
const posts = require("./routes/posts");
const helmet = require("helmet");
const cors = require("cors");

//PORT
const PORT = process.env.PORT || 5000;

//APP
const app = express();

//MIDDLEWARE
app.use(express.json({ limit: "10kb" }));
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  })
);

//ROUTES
app.use("/auth", auth);
app.use("/posts", posts);

//DATABASE CONNECTION
connectDb();

//APP LISTENER
app.listen(PORT, () => {
  console.log(`App listening on PORT ${PORT}`);
});
