import { Request, Response } from "express";
import QRCode from "qrcode";
import { getLocalIP } from "../utils/network.js";

export const getQRCode = async (req: Request, res: Response) => {
  try {
    const ip = getLocalIP();
    const PORT = process.env.PORT
    const url = `http://${ip}:${PORT}`; // base server URL
    // Generate QR as Data URL
    const qrData = await QRCode.toDataURL(url);

    res.json({ url, qr: qrData });
  } catch (err) {
    res.status(500).json({ error: "Failed to generate QR code" });
  }
};
