require("dotenv").config()
const app=require("./src/app")
const connectDB=require("./src/configs/database.config")

connectDB()

app.listen(Port,()=>{
    console.log("Server is running on port: ",Port)
})