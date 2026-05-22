import { Router } from 'express';
import ProfileController from '../controllers/profile-controller.js';
import { authMiddleware } from '../middlewares/auth-middleware.js';

const profileRoute = Router();
const profileController = new ProfileController();

profileRoute.get('/profile', authMiddleware, profileController.getProfile);
profileRoute.get(
  '/profile/applications',
  authMiddleware,
  profileController.getApplications,
);
profileRoute.get(
  '/profile/bookmarks',
  authMiddleware,
  profileController.getBookmarks,
);

export default profileRoute;
