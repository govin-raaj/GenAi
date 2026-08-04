const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const path = require("path")

const app = express()

const isDev = process.env.NODE_ENV !== "production"
const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173"
const publicDirectory = path.join(__dirname, "..", "public")

app.use(express.json())
app.use(cookieParser())
app.use(
  cors({
    origin: isDev ? frontendOrigin : true,
    credentials: true,
  })
)

app.use(express.static(publicDirectory))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")

/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.get("*", (req, res) => {
  if (req.originalUrl.startsWith("/api")) {
    return res.status(404).json({ message: "Not Found" })
  }

  res.sendFile(path.join(publicDirectory, "index.html"))
})

module.exports = app