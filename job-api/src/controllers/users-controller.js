import UsersService from '../services/users-service.js';
import ResponseServer from '../utils/response-server.js';

export default class UsersController {
  constructor() {
    this.usersService = new UsersService();
  }

  create = async (req, res) => {
    const userPayload = req.validated;

    const user = await this.usersService.createUser(userPayload);

    return ResponseServer.success(
      res,
      201,
      {
        id: user.id,
      },
      'User created successfully',
    );
  };

  getById = async (req, res) => {
    const { userId } = req.validatedParams;

    const { user, fromCache } = await this.usersService.getUserById(userId);

    return ResponseServer.success(
      res,
      200,
      user,
      'User retrieved successfully',
      fromCache,
    );
  };
}
