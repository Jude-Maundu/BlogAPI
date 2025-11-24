import express from "express";
// import mongoose => database connection
import mongoose from "mongoose";
// import from dotenv =>configures what is in the env file
import dotenv from "dotenv";
// import blog routes
import blogRoutes from "./routes/blogRoutes.js";
import authRoutes from "./routes/authRoute.js"; 
import userRoutes from "./routes/userRoutes.js";
// import cors
import cors from "cors";



import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// read .env file
dotenv.config();

// setup express app
const app = express();
// setup cors
app.use(cors({origin:"http://localhost:3000",credentials:true})); // allow requests from this origin

// we will be fetching/working with json(key-value pairs) data
// to enable ur serber to work eith json we use a middleware 
app.use(express.json({limit:"10mb"})); // to handle json data

// Make the upload folder accessible publicly(access from frontend)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// test route
app.get("/test", (req, res) => {
  res.send("<h1>Test Route Loaded ...</h1>");
});
// base url for all blog routes
app.use("/api/blogs", blogRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes); 

// All routes not specified
app.use((req, res) => {
  res.status(404).send("<h1>Route Not Found</h1>");
});
console.log(process.env.MONGO_URI);


// Connect to MongoDB

const db = process.env.MONGO_URI;

async function dbconnection() {
  try {
    await mongoose.connect(db);
    console.log("Connected to MongoDB");
    // start the server
    app.listen(4000, () => {
      console.log("Server is running on port  http://localhost:4000");
    });
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
  }
}
dbconnection();
