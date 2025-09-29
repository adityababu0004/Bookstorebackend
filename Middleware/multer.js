import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getMulterStorage = (uploadPath, fieldName) => {
  let fullPath;
  let date = Date.now();

  return multer.diskStorage({
    destination: (req, file, cb) => {
      fullPath = path.join(__dirname, '../uploads', uploadPath);
      fs.mkdirSync(fullPath, { recursive: true });
      cb(null, fullPath);
    },
    filename: (req, file, cb) => {
      cb(null, date + '-' + file.originalname);
    },
  });
};

export const dynamicMultipleUpload = (uploadPath, fieldName) => {
  return multer({
    storage: getMulterStorage(uploadPath, fieldName),
  }).fields(Array.isArray(fieldName) ? fieldName : [{ name: fieldName }]);
};
