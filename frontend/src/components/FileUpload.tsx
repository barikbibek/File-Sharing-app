import React, { useState } from "react";
import axios from "axios";

const API_BASE = `${window.location.origin}/api/files`;

interface Props {
  onUploadSuccess: () => void;
}

const FileUpload: React.FC<Props> = ({ onUploadSuccess }) => {
  const [files, setFiles] = useState<FileList | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const handleUpload = async () => {
    if (!files || files.length === 0) return;

    const formData = new FormData();
    Array.from(files).forEach((file) => {
      formData.append("files", file);
    });

    try {
      await axios.post(`${API_BASE}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (event) => {
          if (event.total) {
            const percent = Math.round((event.loaded * 100) / event.total);
            setProgress(percent);
          }
        },
      });

      setProgress(0);
      setFiles(null);
      onUploadSuccess(); // refresh file list
    } catch (err) {
      console.error(err);
      alert("Upload failed!");
      setProgress(0);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <h2 className="text-lg font-semibold mb-2">Upload Files</h2>
      <input
        type="file"
        multiple
        onChange={(e) => setFiles(e.target.files)}
        className="mb-2"
      />
      <button
        onClick={handleUpload}
        disabled={!files}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
      >
        Upload
      </button>

      {progress > 0 && (
        <div className="mt-4 w-full bg-gray-200 rounded h-5 overflow-hidden">
          <div
            className="bg-green-500 h-5 text-xs flex items-center justify-center text-white transition-all duration-300"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
