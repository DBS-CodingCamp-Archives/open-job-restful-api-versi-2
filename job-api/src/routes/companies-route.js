import { Router } from 'express';
import CompaniesController from '../controllers/companies-controller.js';
import { authMiddleware } from '../middlewares/auth-middleware.js';
import {
  validateIdParam,
  validateSchema,
} from '../middlewares/validate-middleware.js';
import {
  companiesIdValidation,
  createCompaniesValidation,
  updateCompaniesValidation,
} from '../validations/companies-validation.js';

const companiesRoute = Router();
const companiesController = new CompaniesController();

companiesRoute.post(
  '/companies',
  authMiddleware,
  validateSchema(createCompaniesValidation),
  companiesController.create,
);
companiesRoute.get('/companies', companiesController.getAll);
companiesRoute.get(
  '/companies/:id',
  validateIdParam(companiesIdValidation),
  companiesController.getById,
);
companiesRoute.put(
  '/companies/:id',
  authMiddleware,
  validateIdParam(companiesIdValidation),
  validateSchema(updateCompaniesValidation),
  companiesController.update,
);
companiesRoute.delete(
  '/companies/:id',
  authMiddleware,
  validateIdParam(companiesIdValidation),
  companiesController.delete,
);

export default companiesRoute;
