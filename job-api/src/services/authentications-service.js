import AuthenticationError from '../errors/authentication-error.js';
import InvariantError from '../errors/invariant-error.js';
import AuthenticationsRepository from '../repositories/authentications-repository.js';
import UsersRepository from '../repositories/users-repository.js';
import Token from '../utils/token.js';
import { v4 as uuidv4 } from 'uuid';

export default class AuthenticationsService {
  constructor() {
    this.userRepository = new UsersRepository();
    this.authenticationRepository = new AuthenticationsRepository();
  }

  authLogin = async (email, password) => {
    const id = uuidv4();
    const checkUserCredential = await this.userRepository.verifyUserCredential(
      email,
      password,
    );

    if (!checkUserCredential) {
      throw new AuthenticationError('Invalid email or password');
    }

    const accessToken = Token.generateAccessToken({
      id: checkUserCredential.id,
      email: checkUserCredential.email,
      role: checkUserCredential.role,
    });

    const refreshToken = Token.generateRefreshToken({
      id: checkUserCredential.id,
      email: checkUserCredential.email,
      role: checkUserCredential.role,
    });

    await this.authenticationRepository.createRefreshToken({
      id,
      userId: checkUserCredential.id,
      token: refreshToken,
    });

    return {
      accessToken,
      refreshToken,
    };
  };

  authRefreshToken = async (token) => {
    const checkTokenValid =
      await this.authenticationRepository.findToken(token);

    if (!checkTokenValid) {
      throw new InvariantError('Refresh token is not valid');
    }

    const verifyRefreshToken = Token.verifyRefreshToken(token);

    const newGenerateAccessToken = Token.generateAccessToken({
      id: verifyRefreshToken.id,
      email: verifyRefreshToken.email,
      role: verifyRefreshToken.role,
    });

    return newGenerateAccessToken;
  };

  authLogout = async (refreshToken) => {
    const checkTokenValid =
      await this.authenticationRepository.findToken(refreshToken);

    if (!checkTokenValid) {
      throw new InvariantError('Refresh token is not valid');
    }

    const result =
      await this.authenticationRepository.deleteToken(refreshToken);

    if (!result) {
      throw new InvariantError('Failed to logout');
    }

    return result;
  };
}
