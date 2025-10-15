const mongoose=require("mongoose")
require("dotenv").config()
const mongoURI=process.env.MongoDBURI

const connectDB=async()=>{
    try {
        const connect=await mongoose.connect(mongoURI)
        console.log(`connection success ${connect.connection.name}`);
        
    } catch (error) {
         console.log(" Database connection error:", error.message)
    }
}
module.exports=connectDB