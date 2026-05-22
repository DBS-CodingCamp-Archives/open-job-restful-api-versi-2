import Joi from 'joi';
import { uuidValidation } from './common/uuid-validation.js';

const jobsSchema = Joi.object({
  title: Joi.string().min(3).max(255),
  company_id: Joi.string().uuid(),
  category_id: Joi.string().uuid(),
  description: Joi.string(),
  job_type: Joi.string().valid(
    'full-time',
    'part-time',
    'contract',
    'internship',
  ),
  experience_level: Joi.string().valid('junior', 'mid', 'senior'),
  location_type: Joi.string().valid('onsite', 'remote', 'hybrid'),
  location_city: Joi.string().max(100),
  salary_min: Joi.number().integer().min(0),
  salary_max: Joi.number().integer().min(0),
  is_salary_visible: Joi.boolean(),
  status: Joi.string().valid('open', 'closed'),
});

export const createJobsValidation = jobsSchema.fork(
  [
    'title',
    'company_id',
    'category_id',
    'description',
    'job_type',
    'experience_level',
    'location_type',
  ],
  (field) => field.required(),
);

export const updateJobsValidation = jobsSchema.min(1);

export const jobsIdValidation = Joi.object({
  id: uuidValidation,
});
