import express from "express";
import cors from "cors";
import dotenv from 'dotenv'
import fileRoutes from "./routes/fileRoutes.js";
import qrRoutes from "./routes/qrRoutes.js";
import path from 'path'
import { fileURLToPath } from "url";

dotenv.config()
const app = express();
const PORT = Number(process.env.PORT || 4000);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads")); // serve files

app.use("/api/files", fileRoutes);
app.use("/api/qr", qrRoutes)

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


app.listen(PORT,"0.0.0.0", () => {
  console.log(`Server listenning on PORT: ${PORT}`);
});
