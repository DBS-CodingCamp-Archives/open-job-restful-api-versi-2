import bcrypt from 'bcrypt';
import databasePool from '../db/pool.js';
import AuthenticationError from '../errors/authentication-error.js';

export default class UsersRepository {
  constructor() {
    this.pool = databasePool;
  }

  create = async ({
    id,
    name,
    email,
    password,
    role,
    createdAt,
    updatedAt,
  }) => {
    const query = {
      text: 'INSERT INTO users VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING id',
      values: [id, name, email, password, role, createdAt, updatedAt],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getById = async (id) => {
    const query = {
      text: 'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  verifyUserCredential = async (email, password) => {
    const query = {
      text: 'SELECT id, email, role, password FROM users WHERE email = $1',
      values: [email],
    };

    const result = await this.pool.query(query);

    if (!result.rows[0]) {
      throw new AuthenticationError('User not found');
    }

    const user = result.rows[0];

    const matchPassword = await bcrypt.compare(password, user.password);

    if (!matchPassword) {
      throw new AuthenticationError('Email or password is incorrect');
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  };
}
