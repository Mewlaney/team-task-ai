import express from "express"
import { errorHandler } from "./middlewares/error.middleware.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"


const app = express()


// middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());   

// **** Health routes
app.get("/", async(req , res)=>{
    res.send("hello user !! welcome ")
} )


// **** app routes
app.use("/api/v1/auth", authRouter)



app.use(errorHandler)



export default  app