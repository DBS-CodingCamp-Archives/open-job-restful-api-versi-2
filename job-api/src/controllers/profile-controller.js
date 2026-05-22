import ProfileService from '../services/profile-service.js';
import ResponseServer from '../utils/response-server.js';

export default class ProfileController {
  constructor() {
    this.profileService = new ProfileService();
  }

  getProfile = async (req, res) => {
    const { user } = req;

    const profile = await this.profileService.getProfileByUserId({
      userId: user.id,
    });

    return ResponseServer.success(res, 200, profile);
  };

  getApplications = async (req, res) => {
    const { user } = req;

    const applications = await this.profileService.getProfileApplications({
      userId: user.id,
    });

    return ResponseServer.success(res, 200, { applications });
  };

  getBookmarks = async (req, res) => {
    const { user } = req;

    const bookmarks = await this.profileService.getProfileBookmarks({
      userId: user.id,
    });

    return ResponseServer.success(res, 200, { bookmarks });
  };
}
