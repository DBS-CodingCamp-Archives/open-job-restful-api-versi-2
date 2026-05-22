import { Router } from 'express';
import UserController from '../controllers/users-controller.js';
import {
  validateIdParam,
  validateSchema,
} from '../middlewares/validate-middleware.js';
import {
  usersIdValidation,
  usersValidation,
} from '../validations/users-validation.js';

const usersRoute = Router();
const usersController = new UserController();

usersRoute.post(
  '/users',
  validateSchema(usersValidation),
  usersController.create,
);
usersRoute.get(
  '/users/:userId',
  validateIdParam(usersIdValidation),
  usersController.getById,
);

export default usersRoute;
