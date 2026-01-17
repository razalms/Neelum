import express from "express";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import courseRoutes from "./routes/course.routes.js";
import cors from 'cors'

const app = express();
const PORT = 5000;
app.use(cors());

await connectDB();

app.use(express.json());


app.use("/api/courses", courseRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
    console.log(`Server is live on port ${PORT}`);
});
