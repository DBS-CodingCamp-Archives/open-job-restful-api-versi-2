import databasePool from '../db/pool.js';

export default class CompaniesRepository {
  constructor() {
    this.pool = databasePool;
  }

  createCompany = async ({ id, name, description, location, createdBy }) => {
    const query = {
      text: 'INSERT INTO companies (id, name, description, location, created_by) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      values: [id, name, description, location, createdBy],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getAllCompanies = async () => {
    const query = {
      text: 'SELECT id, name, location, description, created_by, created_at FROM companies',
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getCompanyById = async (id) => {
    const query = {
      text: 'SELECT * FROM companies WHERE id = $1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  updateCompany = async ({ id, name, description, location, updatedAt }) => {
    const query = {
      text: 'UPDATE companies SET name = $1, description = $2, location = $3, updated_at = $4 WHERE id = $5 RETURNING *',
      values: [name, description, location, updatedAt, id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  deleteCompany = async (id) => {
    const query = {
      text: 'DELETE FROM companies WHERE id = $1 RETURNING *',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  isOwnerCompany = async ({ companyId, createdBy }) => {
    const query = {
      text: 'SELECT id FROM companies WHERE id = $1 AND created_by = $2',
      values: [companyId, createdBy],
    };

    const result = await this.pool.query(query);

    return result.rows.length > 0;
  };
}
