import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = `${window.location.origin}/api/qr` ;

const QRCodeDisplay: React.FC = () => {
  const [qr, setQr] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchQR = async () => {
      const res = await axios.get(API_BASE);
      setQr(res.data.qr);
      setUrl(res.data.url);
    };
    fetchQR();
  }, []);

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white mt-4 text-center">
      <h2 className="text-lg font-semibold mb-2">Scan to Connect</h2>
      {qr && <img src={qr} alt="QR Code" className="mx-auto" />}
      {url && <p className="mt-2 text-sm text-gray-600">{url}</p>}
    </div>
  );
};

export default QRCodeDisplay;
