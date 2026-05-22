import databasePool from '../db/pool.js';

export default class DocumentRepository {
  constructor() {
    this._pool = databasePool;
  }

  addDocument = async ({
    id,
    userId,
    filename,
    originalName,
    size,
    fileUrl,
    created_at,
    updated_at,
  }) => {
    const query = {
      text: 'INSERT INTO user_documents(id, user_id, filename, original_name, size, file_url, created_at, updated_at) VALUES($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      values: [
        id,
        userId,
        filename,
        originalName,
        size,
        fileUrl,
        created_at,
        updated_at,
      ],
    };

    const result = await this._pool.query(query);

    return result.rows[0];
  };

  getAllDocuments = async () => {
    const query = {
      text: 'SELECT * FROM user_documents',
    };

    const result = await this._pool.query(query);

    return result.rows;
  };

  getByIdDocument = async (id) => {
    const query = {
      text: 'SELECT * FROM user_documents WHERE id = $1',
      values: [id],
    };

    const result = await this._pool.query(query);

    return result.rows[0];
  };

  deleteDocument = async (id) => {
    const query = {
      text: 'DELETE FROM user_documents WHERE id = $1',
      values: [id],
    };

    await this._pool.query(query);

    return true;
  };
}
