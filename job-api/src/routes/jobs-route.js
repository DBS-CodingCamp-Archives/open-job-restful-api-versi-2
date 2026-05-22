import { Router } from 'express';
import JobsController from '../controllers/jobs-controller.js';
import { authMiddleware } from '../middlewares/auth-middleware.js';
import {
  validateIdParam,
  validateSchema,
} from '../middlewares/validate-middleware.js';
import {
  createJobsValidation,
  jobsIdValidation,
  updateJobsValidation,
} from '../validations/jobs-validation.js';

const jobsRoute = Router();
const jobsController = new JobsController();

jobsRoute.post(
  '/jobs',
  authMiddleware,
  validateSchema(createJobsValidation),
  jobsController.create,
);
jobsRoute.get('/jobs', jobsController.getAll);
jobsRoute.get(
  '/jobs/:id',
  validateIdParam(jobsIdValidation),
  jobsController.getById,
);
jobsRoute.get('/jobs/company/:companyId', jobsController.getByIdCompany);
jobsRoute.get('/jobs/category/:categoryId', jobsController.getByIdCategory);
jobsRoute.put(
  '/jobs/:id',
  authMiddleware,
  validateIdParam(jobsIdValidation),
  validateSchema(updateJobsValidation),
  jobsController.update,
);
jobsRoute.delete(
  '/jobs/:id',
  authMiddleware,
  validateIdParam(jobsIdValidation),
  jobsController.delete,
);

export default jobsRoute;
