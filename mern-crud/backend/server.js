import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import UserRoutes from './routes/UserRoutes.js';
const app = express();
const PORT = 5000;

//Middleware
app.use(cors());
app.use(express.json());

//MongoDB connection
mongoose.connect("mongodb://localhost:27017/merntest").then(()=>console.log("MongoDB connected")).catch(err => console.log(err))


//Routes
app.use("/users", UserRoutes)


app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})