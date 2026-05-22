import { Router } from 'express';
import AuthenticationController from '../controllers/authentications-controller.js';
import { validateSchema } from '../middlewares/validate-middleware.js';
import {
  authLoginValidation,
  authLogoutValidation,
  authRefreshTokenValidation,
} from '../validations/authentications-validation.js';

const authenticationsRoute = Router();
const authenticationsController = new AuthenticationController();

authenticationsRoute.post(
  '/authentications',
  validateSchema(authLoginValidation),
  authenticationsController.login,
);
authenticationsRoute.put(
  '/authentications',
  validateSchema(authRefreshTokenValidation),
  authenticationsController.refreshToken,
);
authenticationsRoute.delete(
  '/authentications',
  validateSchema(authLogoutValidation),
  authenticationsController.logout,
);

export default authenticationsRoute;
