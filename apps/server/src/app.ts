import express from "express"


const app = express()


// middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))


// **** Health routes
app.get("/", async(req , res)=>{
    res.send("hello user !! welcome ")
} )







export default  app