import DocumentService from '../services/document-service.js';
import ResponseServer from '../utils/response-server.js';

export default class DocumentController {
  constructor() {
    this._documentService = new DocumentService();
  }

  upload = async (req, res) => {
    const { id: userId } = req.user;

    const document = await this._documentService.uploadDocumentUser({
      userId,
      file: req.file,
    });

    return ResponseServer.success(
      res,
      201,
      document,
      'Document uploaded successfully',
    );
  };

  getAll = async (req, res) => {
    const documents = await this._documentService.getAllDocuments();

    return ResponseServer.success(
      res,
      200,
      { documents },
      'Documents retrieved successfully',
    );
  };

  getById = async (req, res) => {
    const { id } = req.validatedParams;

    const { document, filePath } =
      await this._documentService.getDocumentById(id);

    return ResponseServer.sendFile(
      res,
      filePath,
      document.filename,
      document.original_name,
    );
  };

  delete = async (req, res) => {
    const { id } = req.validatedParams;

    const document = await this._documentService.deleteDocumentById(id);

    return ResponseServer.success(
      res,
      200,
      document,
      'Document deleted successfully',
    );
  };
}
