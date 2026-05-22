import NotFoundError from '../errors/not-found-error.js';
import ProfileRepository from '../repositories/profile-repository.js';

export default class ProfileService {
  constructor() {
    this.profileRepository = new ProfileRepository();
  }

  getProfileByUserId = async ({ userId }) => {
    const profile = await this.profileRepository.getProfileByUserId({
      userId,
    });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    return profile;
  };

  getProfileApplications = async ({ userId }) => {
    const applications = await this.profileRepository.getProfileApplications({
      userId,
    });

    return applications;
  };

  getProfileBookmarks = async ({ userId }) => {
    const bookmarks = await this.profileRepository.getProfileBookmarks({
      userId,
    });

    return bookmarks;
  };
}
