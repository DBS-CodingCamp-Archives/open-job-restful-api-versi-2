import databasePool from '../db/pool.js';

export default class ProfileRepository {
  constructor() {
    this.pool = databasePool;
  }

  getProfileByUserId = async ({ userId }) => {
    const query = {
      text: 'SELECT id, name, email, role FROM users WHERE id = $1',
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getProfileApplications = async ({ userId }) => {
    const query = {
      text: `SELECT  
        applications.id,
        applications.user_id,
        applications.job_id,
        applications.status,
        applications.created_at,

        users.name as user_name,
        users.email as user_email,

        jobs.id as job_id,
        jobs.title as job_title,
        jobs.job_type,
        jobs.experience_level as job_experience_level,
        jobs.location_type as job_location_type,
        jobs.location_city as job_location_city,
        jobs.status as job_status,

        categories.name as category_name,

        companies.name as company_name

      FROM applications 
      JOIN users ON applications.user_id = users.id
      JOIN jobs ON applications.job_id = jobs.id
      JOIN categories ON jobs.category_id = categories.id
      JOIN companies ON jobs.company_id = companies.id
      WHERE user_id = $1`,
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getProfileBookmarks = async ({ userId }) => {
    const query = {
      text: 'SELECT id, user_id, job_id, created_at FROM bookmarks WHERE user_id = $1',
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };
}
