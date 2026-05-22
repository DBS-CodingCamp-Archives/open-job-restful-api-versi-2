import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import ClientError from '../errors/client-error.js';
import NotFoundError from '../errors/not-found-error.js';
import DocumentRepository from '../repositories/document-repository.js';
import { ENV } from '../utils/env.js';

export default class DocumentService {
  constructor() {
    this._documentRepository = new DocumentRepository();
  }

  _checkDocumentExists = async (id) => {
    const document = await this._documentRepository.getByIdDocument(id);

    if (!document) {
      throw new NotFoundError('Document not found');
    }

    const filePath = path.resolve(
      process.cwd(),
      'src/uploads',
      document.filename,
    );

    if (!fs.existsSync(filePath)) {
      throw new NotFoundError('Document file not found');
    }

    return { document, filePath };
  };

  uploadDocumentUser = async ({ userId, file }) => {
    if (!file) {
      throw new ClientError('File is required');
    }

    const { filename, originalname: originalName, size } = file;
    const id = uuidv4();
    const created_at = new Date();
    const updated_at = created_at;
    const baseUrl = (ENV.APP_URL || `http://${ENV.HOST}:${ENV.PORT}`).replace(
      /\/$/,
      '',
    );
    const fileUrl = `${baseUrl}/uploads/${filename}`;

    const document = await this._documentRepository.addDocument({
      id,
      userId,
      filename,
      originalName,
      size,
      fileUrl,
      created_at,
      updated_at,
    });

    if (!document) {
      throw new ClientError('Failed to upload document');
    }

    return {
      ...document,
      documentId: id,
      originalName: originalName,
    };
  };

  getAllDocuments = async () => {
    return await this._documentRepository.getAllDocuments();
  };

  getDocumentById = async (id) => {
    return await this._checkDocumentExists(id);
  };

  deleteDocumentById = async (id) => {
    const { filePath } = await this._checkDocumentExists(id);

    fs.unlinkSync(filePath);

    await this._documentRepository.deleteDocument(id);

    return true;
  };
}
