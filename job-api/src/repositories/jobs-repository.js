import databasePool from '../db/pool.js';

export default class JobsRepository {
  constructor() {
    this.pool = databasePool;
  }

  createJob = async (jobPayloadCreate) => {
    const {
      id,
      title,
      company_id,
      category_id,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
      created_at,
      updated_at,
    } = jobPayloadCreate;

    const query = {
      text: `
      INSERT INTO jobs (id, title, company_id, category_id, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *
    `,
      values: [
        id,
        title,
        company_id,
        category_id,
        description,
        job_type,
        experience_level,
        location_type,
        location_city,
        salary_min,
        salary_max,
        is_salary_visible,
        status,
        created_at,
        updated_at,
      ],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getJobs = async ({ title, companyName }) => {
    const jobFields = [
      'jobs.id',
      'jobs.title',
      'jobs.company_id',
      'jobs.category_id',
      'jobs.description',
      'jobs.job_type',
      'jobs.experience_level',
      'jobs.location_type',
      'jobs.location_city',
      'jobs.salary_min',
      'jobs.salary_max',
      'jobs.is_salary_visible',
      'jobs.status',
    ];

    let query = `
      SELECT ${jobFields.join(', ')}
      FROM jobs
      JOIN companies ON jobs.company_id = companies.id
    `;

    const conditions = [];
    const values = [];

    if (title) {
      conditions.push(`jobs.title ILIKE $${values.length + 1}`);
      values.push(`%${title}%`);
    }

    if (companyName) {
      conditions.push(`companies.name ILIKE $${values.length + 1}`);
      values.push(`%${companyName}%`);
    }

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }

    const result = await this.pool.query(query, values);

    return result.rows;
  };

  getJobById = async (id) => {
    const query = {
      text: 'SELECT * FROM jobs WHERE id = $1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getJobsByCompanyId = async (companyId) => {
    const query = {
      text: 'SELECT * FROM jobs WHERE company_id = $1',
      values: [companyId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getJobsByCategoryId = async (categoryId) => {
    const query = {
      text: 'SELECT * FROM jobs WHERE category_id = $1',
      values: [categoryId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  updateJob = async (id, jobPayloadUpdate) => {
    const allowedColumns = [
      'title',
      'company_id',
      'category_id',
      'description',
      'job_type',
      'experience_level',
      'location_type',
      'location_city',
      'salary_min',
      'salary_max',
      'is_salary_visible',
      'status',
      'updated_at',
    ];

    const entries = Object.entries(jobPayloadUpdate).filter(
      ([key, value]) => allowedColumns.includes(key) && value !== undefined,
    );

    const setClauses = entries.map(([key], index) => `${key} = $${index + 1}`);

    const values = entries.map(([, value]) => value);

    const query = {
      text: `
      UPDATE jobs SET
      ${setClauses.join(', ')}
      WHERE id = $${values.length + 1}
      RETURNING *
    `,
      values: [...values, id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  deleteJob = async (id) => {
    const query = {
      text: 'DELETE FROM jobs WHERE id = $1 RETURNING *',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };
}
