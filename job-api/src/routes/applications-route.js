import { Router } from 'express';
import ApplicationsController from '../controllers/applications-controller.js';
import { authMiddleware } from '../middlewares/auth-middleware.js';
import {
  validateIdParam,
  validateSchema,
} from '../middlewares/validate-middleware.js';
import {
  applicationIdValidation,
  applyForJobValidation,
  updateStatusApplicationsValidation,
} from '../validations/applications-validation.js';

const applicationsRoute = Router();
const applicationsController = new ApplicationsController();

applicationsRoute.post(
  '/applications',
  authMiddleware,
  validateSchema(applyForJobValidation),
  applicationsController.create,
);
applicationsRoute.get(
  '/applications',
  authMiddleware,
  applicationsController.getAll,
);
applicationsRoute.get(
  '/applications/:id',
  authMiddleware,
  validateIdParam(applicationIdValidation),
  applicationsController.getById,
);
applicationsRoute.get(
  '/applications/user/:userId',
  authMiddleware,
  applicationsController.getByUserId,
);
applicationsRoute.get(
  '/applications/job/:jobId',
  authMiddleware,
  applicationsController.getByJobId,
);
applicationsRoute.put(
  '/applications/:id',
  authMiddleware,
  validateIdParam(applicationIdValidation),
  validateSchema(updateStatusApplicationsValidation),
  applicationsController.updateStatus,
);
applicationsRoute.delete(
  '/applications/:id',
  authMiddleware,
  validateIdParam(applicationIdValidation),
  applicationsController.delete,
);

export default applicationsRoute;
