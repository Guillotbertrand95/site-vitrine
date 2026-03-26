const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const routes = require("./routes");

const app = express();

app.use(cors({
	origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
	res.json({ message: "Backend OK 🚀" });
});

app.use("/api", routes);

module.exports = app;
