import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"

import connectDB from "./config/db.js"

import authRoutes from "./routes/authRoutes.js"
import caseRoutes from "./routes/caseRoutes.js"
import workflowRoutes from "./routes/workflowRoutes.js"
import requestRoutes from "./routes/requestRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"
import aiRoutes from "./routes/aiRoutes.js"

dotenv.config()

const app = express()

app.use(cors({
  origin: "https://tetherxfinall.vercel.app", // Standard Vite port
  credentials: true
}))

app.use(express.json())
app.use(cookieParser())

connectDB()

app.use("/api/auth", authRoutes)

app.use("/api/cases", caseRoutes)

app.use("/api/workflow", workflowRoutes)

app.use("/api/request", requestRoutes)

app.use("/api/admin", adminRoutes)

app.use("/api/ai", aiRoutes)

app.get("/", (req, res) => {
  res.send("AI Triage API Running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`)
})
