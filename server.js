const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use("/api", productRoutes);

app.get("/", (req,res)=>{
    res.send("API Running");
});

app.get("/", (req, res) => {
  res.send("Store Inventory API Running Successfully");
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});