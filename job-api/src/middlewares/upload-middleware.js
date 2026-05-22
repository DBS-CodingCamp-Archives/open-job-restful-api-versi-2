import fs from 'fs';
import multer from 'multer';
import path from 'path';
import ClientError from '../errors/client-error.js';

export default class UploadMiddleware {
  constructor() {
    this._storage = this._configureStorage();
    this._fileFilter = this._fileFilter.bind(this);
  }

  _configureStorage() {
    const UPLOAD_FOLDER = path.resolve(process.cwd(), 'src/uploads');

    if (!fs.existsSync(UPLOAD_FOLDER)) {
      fs.mkdirSync(UPLOAD_FOLDER, { recursive: true });
    }

    return multer.diskStorage({
      destination: (req, file, callback) => {
        callback(null, UPLOAD_FOLDER);
      },
      filename: (req, file, callback) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        const extension = file.originalname.split('.').pop();
        callback(null, `${file.fieldname}-${uniqueSuffix}.${extension}`);
      },
    });
  }

  _fileFilter(req, file, callback) {
    const allowedTypes = ['application/pdf'];

    if (allowedTypes.includes(file.mimetype)) {
      callback(null, true);
    } else {
      callback(new ClientError('File is required.'), false);
    }
  }

  uploadFile(fieldName) {
    return multer({
      storage: this._storage,
      fileFilter: this._fileFilter,
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    }).single(fieldName);
  }
}
