import Joi from 'joi';
import { passwordSchema } from './common/password-validation.js';

const refreshTokenValidation = Joi.object({
  refreshToken: Joi.string().required(),
});

export const authLoginValidation = Joi.object({
  email: Joi.string().email().required(),
  password: passwordSchema,
});

export const authRefreshTokenValidation = refreshTokenValidation;

export const authLogoutValidation = refreshTokenValidation;
