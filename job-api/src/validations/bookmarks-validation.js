import Joi from 'joi';
import { uuidValidation } from './common/uuid-validation.js';

export const addBookmarksValidation = Joi.object({
  jobId: uuidValidation,
});

export const bookmarksIdValidation = Joi.object({
  id: uuidValidation.optional(),
  jobId: uuidValidation,
});
