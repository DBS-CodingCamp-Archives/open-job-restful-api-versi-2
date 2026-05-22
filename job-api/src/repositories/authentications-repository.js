import databasePool from '../db/pool.js';

export default class AuthenticationsRepository {
  constructor() {
    this.pool = databasePool;
  }

  createRefreshToken = async ({ id, userId, token }) => {
    const query = {
      text: 'INSERT INTO authentications (id, user_id, token) VALUES ($1, $2, $3) RETURNING id',
      values: [id, userId, token],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  findToken = async (token) => {
    const query = {
      text: 'SELECT * FROM authentications WHERE token = $1',
      values: [token],
    };

    const result = await this.pool.query(query);

    if (!result.rows.length) {
      return null;
    }

    return result.rows[0];
  };

  deleteToken = async (token) => {
    const query = {
      text: 'DELETE FROM authentications WHERE token = $1 RETURNING id',
      values: [token],
    };

    const result = await this.pool.query(query);

    if (!result.rows.length) {
      return null;
    }

    return result.rows[0];
  };
}
