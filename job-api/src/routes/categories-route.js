import { Router } from 'express';
import CategoriesController from '../controllers/categories-controller.js';
import { authMiddleware } from '../middlewares/auth-middleware.js';
import {
  validateIdParam,
  validateSchema,
} from '../middlewares/validate-middleware.js';
import {
  categoriesIdValidation,
  createCategoriesValidation,
  updateCategoriesValidation,
} from '../validations/categories-validation.js';

const categoriesRoute = Router();
const categoriesController = new CategoriesController();

categoriesRoute.post(
  '/categories',
  authMiddleware,
  validateSchema(createCategoriesValidation),
  categoriesController.create,
);
categoriesRoute.get('/categories', categoriesController.getAll);
categoriesRoute.get(
  '/categories/:id',
  validateIdParam(categoriesIdValidation),
  categoriesController.getById,
);
categoriesRoute.put(
  '/categories/:id',
  authMiddleware,
  validateIdParam(categoriesIdValidation),
  validateSchema(updateCategoriesValidation),
  categoriesController.update,
);
categoriesRoute.delete(
  '/categories/:id',
  authMiddleware,
  validateIdParam(categoriesIdValidation),
  categoriesController.delete,
);

export default categoriesRoute;
