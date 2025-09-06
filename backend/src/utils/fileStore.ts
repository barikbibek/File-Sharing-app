export interface FileMeta {
  id: string;
  name: string;
  path: string;
  size: number;
}

let files: FileMeta[] = [];

export const addFile = (file: FileMeta) => {
  files.push(file);
};

export const getFiles = () => files;

export const getFileById = (id: string) => files.find(f => f.id === id);

export const removeFileById = (id: string) => {
  files = files.filter(f => f.id !== id);
};