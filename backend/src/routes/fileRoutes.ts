import { Router } from "express";
import { upload } from "../middleware/upload.js";
import { uploadFile, listFiles, downloadFile } from "../controllers/fileController.js";

const router = Router();

router.post("/upload", upload.array("files"), uploadFile);
router.get("/", listFiles);
router.get("/download/:id", downloadFile);

export default router;
