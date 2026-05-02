const express = require("express");
const connectDB = require("./config/db");
const movieRoutes = require("./routes/movieRoutes");

const app = express();

app.use(express.json());

connectDB();

app.use("/api", movieRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));