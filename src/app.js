const express = require("express");
const cors = require("cors");
const app = express();
const urlRoutes = require("./routes/urlRoutes");
app.use(cors());
app.use(express.json());
app.use("/", urlRoutes);
module.exports = app;
