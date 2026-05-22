import Joi from 'joi';
import { uuidValidation } from './common/uuid-validation.js';

const companiesSchema = Joi.object({
  name: Joi.string().min(3).max(255),
  description: Joi.string().max(1000),
  location: Joi.string().min(3).max(255),
});

export const createCompaniesValidation = companiesSchema.fork(
  ['name', 'description', 'location'],
  (field) => field.required(),
);

export const updateCompaniesValidation = companiesSchema.min(1);

export const companiesIdValidation = Joi.object({
  id: uuidValidation,
});
