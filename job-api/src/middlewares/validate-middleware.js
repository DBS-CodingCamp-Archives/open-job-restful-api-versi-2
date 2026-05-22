import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';

export const validateSchema = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    allowUnknown: false,
    stripUnknown: true,
  });

  if (error) {
    return next(
      new InvariantError(
        error.details.map((detail) => detail.message).join(', '),
      ),
    );
  }

  req.validated = value;

  next();
};

export const validateIdParam = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.params, {
    abortEarly: false,
    allowUnknown: false,
    stripUnknown: true,
  });

  if (error) {
    return next(new NotFoundError('Id is not valid'));
  }

  req.validatedParams = value;

  next();
};
