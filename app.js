require("dotenv").config();

const componentRoutes = require("./routes/componentRoutes");
const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const app = express();   // ⬅️ WAJIB sebelum app.use()
const buildRoutes = require("./routes/buildRoutes");
const aiRoutes = require("./routes/aiRoutes");
const gameRoutes = require("./routes/gameRoutes");
const errorHandler = require("./middlewares/errorHandler");



app.use(cors());
app.use(express.json());
app.use(componentRoutes);
app.use(aiRoutes);
app.use(buildRoutes);
app.use(gameRoutes);
app.use(errorHandler);


app.use(userRoutes);     // ⬅️ sekarang aman

app.get("/", (req, res) => {
  res.json({ message: "Pingame PC Builder API Running" });
});

const PORT = 3000;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
