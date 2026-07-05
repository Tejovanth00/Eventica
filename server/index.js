const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));
app.use('/api/register', require('./routes/registerRoutes'));

const PORT = process.env.PORT || 5000;
  
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


