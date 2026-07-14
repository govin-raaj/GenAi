require("dotenv").config()
const app=require("./src/app")
const connectDB=require("./src/configs/database.config")

connectDB()

const port= process.env.Port

app.listen(port,()=>{
    console.log("Server is running on port: ", port)
})