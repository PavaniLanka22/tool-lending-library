const express = require("express");
const cors = require("cors");

const toolRoutes = require("./routes/tool.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Tool Lending Library API is running...");
});

app.use("/api/tools", toolRoutes);

module.exports = app;