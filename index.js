const express=require("express")
const app=express()
require("dotenv").config();
const connectDB=require("./config/db")
const postRoutes=require("./routes/postRoutes");
const errorHandler = require("./MiddleWare/errorHandler");


//connected MOndoDB
connectDB()
// midleware
app.use(express.json())
// routes
app.use("/api", postRoutes)

app.use(errorHandler)

app.listen(process.env.PORT,()=>{
    console.log(`listening at port ${process.env.PORT}`)
    
})