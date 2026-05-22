import databasePool from '../db/pool.js';

export default class ApplicationsRepository {
  constructor() {
    this.pool = databasePool;
  }

  createApplication = async ({
    id,
    userId,
    jobId,
    status,
    createdAt,
    updatedAt,
  }) => {
    const query = {
      text: 'INSERT INTO applications (id, user_id, job_id, status, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      values: [id, userId, jobId, status, createdAt, updatedAt],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getApplications = async () => {
    const query = {
      text: `
      SELECT 
        applications.*,
        
        users.name as user_name,
        users.email as user_email,

        jobs.title as job_title,
        jobs.job_type,
        jobs.location_city,
        jobs.salary_min,
        
        companies.name AS company_name

      FROM applications
      JOIN users ON applications.user_id = users.id
      JOIN jobs ON applications.job_id = jobs.id
      JOIN companies ON jobs.company_id = companies.id
      `,
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getApplicationById = async (id) => {
    const query = {
      text: 'SELECT id, user_id, job_id, status, created_at, updated_at FROM applications WHERE id = $1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getApplicationsByUserId = async (userId) => {
    const query = {
      text: 'SELECT id, user_id, job_id, status, created_at, updated_at FROM applications WHERE user_id = $1',
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getApplicationsByJobId = async (jobId) => {
    const query = {
      text: 'SELECT id, user_id, job_id, status, created_at, updated_at FROM applications WHERE job_id = $1',
      values: [jobId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  updateStatusApplication = async ({ id, status, updatedAt }) => {
    const query = {
      text: 'UPDATE applications SET status = $1, updated_at = $2 WHERE id = $3 RETURNING *',
      values: [status, updatedAt, id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  deleteApplication = async (id) => {
    const query = {
      text: 'DELETE FROM applications WHERE id = $1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rowCount > 0;
  };

  checkDuplicateApplication = async ({ userId, jobId }) => {
    const query = {
      text: 'SELECT id FROM applications WHERE user_id = $1 AND job_id = $2 LIMIT 1',
      values: [userId, jobId],
    };

    const result = await this.pool.query(query);

    return result.rows.length > 0;
  };
}
