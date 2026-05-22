import databasePool from '../db/pool.js';

export default class CategoriesRepository {
  constructor() {
    this.pool = databasePool;
  }

  createCategory = async ({ id, name, createdAt, updatedAt }) => {
    const query = {
      text: 'INSERT INTO categories (id, name, created_at, updated_at) VALUES ($1, $2, $3, $4) RETURNING *',
      values: [id, name, createdAt, updatedAt],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getAllCategories = async () => {
    const query = {
      text: 'SELECT * FROM categories',
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getCategoryById = async (id) => {
    const query = {
      text: 'SELECT * FROM categories WHERE id = $1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  updateCategory = async ({ id, name, updatedAt }) => {
    const query = {
      text: 'UPDATE categories SET name = $1, updated_at = $2 WHERE id = $3 RETURNING *',
      values: [name, updatedAt, id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  deleteCategory = async (id) => {
    const query = {
      text: 'DELETE FROM categories WHERE id = $1 RETURNING *',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };
}
