import express from "express";
import studentRoutes from "./src/student/routes.js";
import dotenv from "dotenv";
import cors from "cors"
dotenv.config();



const app = express();
const PORT = process.env.PORT || 3001 ; // Change the port number

// MIDELWARE
app.use(express.json());
app.use(cors({
  origin:"*"
}))

app.get("/", (req, res) => {
  res.send("Assala....");
});

app.use("/api/v1/students", studentRoutes);

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
