import { Router } from 'express';
import BookmarksController from '../controllers/bookmarks-controller.js';
import { authMiddleware } from '../middlewares/auth-middleware.js';
import { validateIdParam } from '../middlewares/validate-middleware.js';
import {
  addBookmarksValidation,
  bookmarksIdValidation,
} from '../validations/bookmarks-validation.js';

const bookmarksRoute = Router();
const bookmarksController = new BookmarksController();

bookmarksRoute.post(
  '/jobs/:jobId/bookmark',
  authMiddleware,
  validateIdParam(addBookmarksValidation),
  bookmarksController.create,
);
bookmarksRoute.get(
  '/bookmarks',
  authMiddleware,
  bookmarksController.getUserBookmarks,
);
bookmarksRoute.get(
  '/jobs/:jobId/bookmark/:id',
  authMiddleware,
  validateIdParam(bookmarksIdValidation),
  bookmarksController.getUserBookmarkById,
);
bookmarksRoute.delete(
  '/jobs/:jobId/bookmark',
  authMiddleware,
  validateIdParam(bookmarksIdValidation),
  bookmarksController.deleteUserBookmark,
);

export default bookmarksRoute;
