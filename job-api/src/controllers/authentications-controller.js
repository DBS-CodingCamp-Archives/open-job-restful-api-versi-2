import AuthenticationsService from '../services/authentications-service.js';
import ResponseServer from '../utils/response-server.js';

export default class AuthenticationsController {
  constructor() {
    this.authenticationsService = new AuthenticationsService();
  }

  login = async (req, res) => {
    const { email, password } = req.validated;

    const result = await this.authenticationsService.authLogin(email, password);

    return ResponseServer.success(res, 200, result, 'Login successful');
  };

  refreshToken = async (req, res) => {
    const { refreshToken } = req.validated;

    const result =
      await this.authenticationsService.authRefreshToken(refreshToken);

    return ResponseServer.success(
      res,
      200,
      { accessToken: result },
      'Refresh token successful',
    );
  };

  logout = async (req, res) => {
    const { refreshToken } = req.validated;

    const result = await this.authenticationsService.authLogout(refreshToken);

    return ResponseServer.success(res, 200, result, 'Logout successful');
  };
}
