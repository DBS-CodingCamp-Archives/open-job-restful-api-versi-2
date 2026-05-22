import databasePool from '../db/pool.js';

export default class BookmarksRepository {
  constructor() {
    this.pool = databasePool;
  }

  createBookmark = async ({ id, userId, jobId, createdAt }) => {
    const query = {
      text: 'INSERT INTO bookmarks (id, user_id, job_id, created_at) VALUES ($1, $2, $3, $4) RETURNING *',
      values: [id, userId, jobId, createdAt],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getBookmarksUser = async ({ userId }) => {
    const query = {
      text: `
      SELECT 
        bookmarks.id,
        bookmarks.user_id,

        users.name as user_name,
        users.email as user_email,

        jobs.id as job_id,
        jobs.title as job_title,
        jobs.description as job_description,
        jobs.job_type,
        jobs.experience_level as job_experience_level,
        jobs.location_type as job_location_type,
        jobs.location_city as job_location_city,
        jobs.salary_min as job_salary_min,
        jobs.salary_max as job_salary_max,
        jobs.status as job_status,

        categories.name as category_name,

        companies.name as company_name,
        companies.location as company_location,
        companies.created_by as company_created_by

      FROM bookmarks
      JOIN users ON bookmarks.user_id = users.id
      JOIN jobs ON bookmarks.job_id = jobs.id
      JOIN categories ON jobs.category_id = categories.id
      JOIN companies ON jobs.company_id = companies.id
      WHERE user_id = $1`,
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getBookmarkById = async ({ id, jobId }) => {
    const query = {
      text: 'SELECT id, user_id, job_id, created_at FROM bookmarks WHERE id = $1 AND job_id = $2',
      values: [id, jobId],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  deleteBookmarkUser = async ({ jobId, userId }) => {
    const query = {
      text: 'DELETE FROM bookmarks WHERE job_id = $1 AND user_id = $2',
      values: [jobId, userId],
    };

    const result = await this.pool.query(query);

    return result.rowCount > 0;
  };
}
