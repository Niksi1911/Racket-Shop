import express from "express"
import mongoose from "mongoose";
import racketRouter from "./routes/racketRouter.js";
import cors from "cors";


const app = express();
const port = process.env.PORT || 4000;

app.use(cors())


mongoose.connect("mongodb://127.0.0.1:27017/racketShop")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err)=> console.log("MongoDB connection error:",err))

app.get("/",(req,res)=>{
    res.send("Welcome to my API ");
})

app.use("/api",racketRouter());

app.listen(port, ()=>{
    console.log("Running on port " + port)
})

