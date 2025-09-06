import React, { useState, useEffect } from "react";
import axios from "axios";
import FileUpload from "../components/FileUpload";
import FileList, { type FileMeta } from "../components/FileList";
import QRCodeDisplay from "../components/QRCodeDisplay";

const API_BASE = `${window.location.origin}/api/files`;

const Home: React.FC = () => {
  const [files, setFiles] = useState<FileMeta[]>([]);

  const fetchFiles = async () => {
    const res = await axios.get(API_BASE);
    setFiles(res.data);
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Teleshare</h1>
      <QRCodeDisplay />
      <FileUpload onUploadSuccess={fetchFiles}/>
      <FileList files={files}/>
    </div>
  );
};

export default Home;
