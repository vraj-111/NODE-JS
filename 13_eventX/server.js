import express from "express";
import dotenv from "dotenv";
import httpError from "./middleware/httpError.js";
import connectDB from "./config/db.js"
import userRoutes from "./src/features/user/userRoutes.js";

dotenv.config({path:"./.env"})

const app = express();

app.use(express.json());

app.use("/user", userRoutes);
app.get("/",(req,res)=>{

    res.json("hello from bachha's eventX server")

})

app.use((req,res,next)=>{

    next(new httpError("request routes not found",404))

})

app.use((error,req,res,next)=>{

    if(res.headersSent){

        next(new httpError(error))

    }

    res.status(error.statusCode || 500).json({message:error.message || "internal server error"})

})

const port = process.env.PORT || 5001;

async function startServer() {

    try {
        
        const connect = await connectDB();

        if(!connectDB){

            throw new Error("db connected is failed")

        }

        app.listen(port,(error)=>{

            if(error){
                console.log(error.message)
            }

            console.log(`server running on port ${port}`)
        })


    } catch (error) {
        console.log(error.message)
    }
    
}

startServer();