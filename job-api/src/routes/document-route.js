import { Router } from 'express';
import DocumentController from '../controllers/document-controller.js';
import { authMiddleware } from '../middlewares/auth-middleware.js';
import UploadMiddleware from '../middlewares/upload-middleware.js';
import { validateIdParam } from '../middlewares/validate-middleware.js';
import { documentsIdValidation } from '../validations/documents-validation.js';

const documentRoute = Router();
const documentController = new DocumentController();
const uploadMiddleware = new UploadMiddleware();
const fieldNameUpload = 'document';

documentRoute.post(
  '/documents',
  authMiddleware,
  uploadMiddleware.uploadFile(fieldNameUpload),
  documentController.upload,
);
documentRoute.get('/documents', documentController.getAll);
documentRoute.get(
  '/documents/:id',
  validateIdParam(documentsIdValidation),
  documentController.getById,
);
documentRoute.delete(
  '/documents/:id',
  authMiddleware,
  validateIdParam(documentsIdValidation),
  documentController.delete,
);

export default documentRoute;
