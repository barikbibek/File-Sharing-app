import { Request, Response } from "express";
import { addFile, getFiles, getFileById, removeFileById } from "../utils/fileStore.js";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import fs from 'fs'

export const uploadFile = (req: Request, res: Response) => {
  if (!req.files || !Array.isArray(req.files)) {
    return res.status(400).json({ error: "No files uploaded" });
  }

  const uploadedFiles = req.files.map((file: Express.Multer.File) => {
    const newFile = {
      id: uuidv4(),
      name: file.originalname,
      path: file.path,
      size: file.size,
    };
    addFile(newFile);
    return newFile;
  });

  res.json({ message: "Files uploaded successfully", files: uploadedFiles });
};

export const listFiles = (req: Request, res: Response) => {
  res.json(getFiles());
};

export const downloadFile = (req: Request, res: Response) => {
  const file = getFileById(req.params.id);
  if (!file) return res.status(404).json({ error: "File not found" });

  const filePath = path.resolve(file.path);

  res.download(filePath, file.name, (err) => {
    if (err) {
      console.error("Download error:", err);
      return;
    }

    fs.unlink(filePath, (unlinkErr) => {
      if (unlinkErr) {
        console.error("Error deleting file:", unlinkErr);
      } else {
        console.log(`Deleted file: ${filePath}`);
      }
    });

    removeFileById(req.params.id);
  });
};