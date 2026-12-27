import express from "express"
import cors from "cors";
import dotenv from "dotenv"
import uploadRouter from "./routes/upload.route.js";
import settingRoute from "./routes/setting.route.js";
import dbConnect from "./utils/db.connect.js";

dotenv.config()

const app = express();
const PORT = process.env.PORT || 5000


app.use(cors({ origin: process.env.CLIENT_URL }));

app.use(express.json());


app.use("/uploads",express.static("uploads"))
app.use("/api/models", uploadRouter)
app.use("/api/settings",settingRoute)


dbConnect()

app.listen(PORT,()=> {
    console.log(`API running on port ${process.env.PORT}`)
})