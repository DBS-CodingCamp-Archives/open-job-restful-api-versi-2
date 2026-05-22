import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import UsersRepository from '../repositories/users-repository.js';
import CacheService from '../cache/cache-service.js';
import CacheKey from '../cache/cache-key.js';

export default class UsersService {
  constructor() {
    this.userRepository = new UsersRepository();
    this.cacheService = new CacheService();
    this.cacheKey = CacheKey;
  }

  createUser = async ({ name, email, password, role }) => {
    const id = uuidv4();
    const createdAt = new Date();
    const updatedAt = createdAt;
    const hashedPassword = await bcrypt.hash(password, 10);

    const userPayload = {
      id,
      name,
      email,
      password: hashedPassword,
      role,
      createdAt,
      updatedAt,
    };

    const user = await this.userRepository.create(userPayload);

    if (!user) {
      throw new InvariantError('Failed to create user');
    }

    return user;
  };

  getUserById = async (userId) => {
    const keyUserCache = this.cacheKey.user(userId);

    const userCached = await this.cacheService.get(keyUserCache);

    if (userCached) {
      return { user: userCached, fromCache: true };
    }

    const user = await this.userRepository.getById(userId);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    await this.cacheService.set(keyUserCache, user);

    return { user, fromCache: false };
  };
}
