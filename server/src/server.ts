import express from "express";
import { errorHandler } from "./middlewares/errorHandler";
import  connectDB  from "./config/database";
import vehicleRoute from "./routes/vehicalRoutes"
import bookingRoute from "./routes/bookingRoutes"
import cors from "cors"

import dotenv from "dotenv"


dotenv.config()

const app = express();

app.use(express.json())

const PORT = process.env.PORT || 8000;

app.use(cors())
connectDB()

app.use("/api",vehicleRoute)
app.use("/api",bookingRoute)



app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
