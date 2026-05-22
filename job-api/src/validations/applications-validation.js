import Joi from 'joi';
import { uuidValidation } from './common/uuid-validation.js';

const statusEnum = ['pending', 'accepted', 'rejected'];

// nama variable untuk collection Apply For Job di postman
export const applyForJobValidation = Joi.object({
  user_id: uuidValidation,
  job_id: uuidValidation,
  status: Joi.string()
    .valid(...statusEnum)
    .required(),
});

export const updateStatusApplicationsValidation = Joi.object({
  status: Joi.string()
    .valid(...statusEnum)
    .required(),
});

export const applicationIdValidation = Joi.object({
  id: uuidValidation,
});
