import jwt from 'jsonwebtoken';
import AuthenticationError from '../errors/authentication-error.js';
import { ENV } from './env.js';

export default class Token {
  static generateAccessToken(payload) {
    return jwt.sign(payload, ENV.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
  }

  static generateRefreshToken(payload) {
    return jwt.sign(payload, ENV.REFRESH_TOKEN_KEY, { expiresIn: '3h' });
  }

  static verifyAccessToken(accessToken) {
    try {
      return jwt.verify(accessToken, ENV.ACCESS_TOKEN_KEY);
    } catch {
      throw new AuthenticationError('Invalid token');
    }
  }

  static verifyRefreshToken(refreshToken) {
    try {
      return jwt.verify(refreshToken, ENV.REFRESH_TOKEN_KEY);
    } catch {
      throw new AuthenticationError('Invalid token');
    }
  }
}
