import ResponseServer from '../utils/response-server.js';
import Token from '../utils/token.js';

export const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.indexOf('Bearer ') === 0) {
    const user = await Token.verifyAccessToken(authHeader.split(' ')[1]);

    req.user = user;

    return next();
  }

  return ResponseServer.unauthorized(
    res,
    401,
    'failed',
    'Please provide access token',
  );
};
