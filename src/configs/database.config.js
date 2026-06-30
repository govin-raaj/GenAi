const mongoose=require("mongoose")

async function connectToDB() {

    try {
        const conn=await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to Database || Conn: ",conn)
    }
    catch (err) {
        console.log(err)
    }
}

module.exports = connectToDB