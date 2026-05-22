import Joi from 'joi';
import { uuidValidation } from './common/uuid-validation.js';

const categoriesSchema = Joi.string().min(3).max(50);

export const createCategoriesValidation = Joi.object({
  name: categoriesSchema.required(),
});

export const updateCategoriesValidation = Joi.object({
  name: categoriesSchema.optional(),
}).min(1);

export const categoriesIdValidation = Joi.object({
  id: uuidValidation,
});
