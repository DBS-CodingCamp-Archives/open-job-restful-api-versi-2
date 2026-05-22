import databasePool from '../config/database.js';

export default class ApplicationsRepository {
  constructor() {
    this.pool = databasePool;
  }

  getApplicationNotificationById = async (id) => {
    const query = {
      text: `
        SELECT 
          a.id as application_id,
          a.created_at as application_date,

          u.name as applicant_name,
          u.email as applicant_email,

          o.email as owner_email,
          o.name as owner_name,

          j.title as job_title,
          c.name as company_name
          
        FROM applications a
        JOIN users u ON a.user_id = u.id
        JOIN jobs j ON a.job_id = j.id
        JOIN companies c ON j.company_id = c.id
        JOIN users o ON c.created_by = o.id
        WHERE a.id = $1
      `,
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };
}
