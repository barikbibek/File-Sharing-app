import React from "react";

export interface FileMeta {
  id: string;
  name: string;
  size: number;
}

interface Props {
  files: FileMeta[];
}

const FileList: React.FC<Props> = ({ files }) => {
  const API_BASE = `${window.location.origin}/api/files`;

  // Helper to format file size
  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`;
  };

  const handleCopyLink = (id: string) => {
    const link = `${API_BASE}/download/${id}`;
    navigator.clipboard.writeText(link);
    alert("Download link copied!");
  };

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white mt-4">
      <h2 className="text-lg font-semibold mb-2">Available Files</h2>

      {files.length === 0 ? (
        <p className="text-gray-500 italic">No files uploaded yet.</p>
      ) : (
        <ul>
          {files.map((file) => (
            <li
              key={file.id}
              className="flex justify-between items-center p-2 border-b"
            >
              <span>
                {file.name} ({formatSize(file.size)})
              </span>
              <div className="flex gap-2">
                <a
                  href={`${API_BASE}/download/${file.id}`}
                  className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Download
                </a>
                <button
                  onClick={() => handleCopyLink(file.id)}
                  className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
                >
                  Copy Link
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FileList;
