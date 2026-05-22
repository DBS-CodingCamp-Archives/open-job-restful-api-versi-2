import Joi from 'joi';
import { uuidValidation } from './common/uuid-validation.js';

export const documentsIdValidation = Joi.object({
  id: uuidValidation,
});
