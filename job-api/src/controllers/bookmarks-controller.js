import BookmarksService from '../services/bookmarks-service.js';
import ResponseServer from '../utils/response-server.js';

export default class BookmarksController {
  constructor() {
    this.bookmarksService = new BookmarksService();
  }

  create = async (req, res) => {
    const { id: userId } = req.user;
    const { jobId } = req.validatedParams;

    const bookmark = await this.bookmarksService.createBookmark({
      userId,
      jobId,
    });

    return ResponseServer.success(
      res,
      201,
      bookmark,
      'Bookmark created successfully',
    );
  };

  getUserBookmarks = async (req, res) => {
    const { id: userId } = req.user;

    const { bookmarks, fromCache } =
      await this.bookmarksService.getAllBookmarksUser({
        userId,
      });

    return ResponseServer.success(
      res,
      200,
      { bookmarks },
      'Bookmarks retrieved successfully',
      fromCache,
    );
  };

  getUserBookmarkById = async (req, res) => {
    const { id, jobId } = req.validatedParams;

    const bookmark = await this.bookmarksService.getBookmarkById({
      id,
      jobId,
    });

    return ResponseServer.success(
      res,
      200,
      bookmark,
      'Bookmark retrieved successfully',
    );
  };

  deleteUserBookmark = async (req, res) => {
    const { jobId } = req.validatedParams;
    const { id: userId } = req.user;

    const isDeleted = await this.bookmarksService.deleteBookmarkUser({
      userId,
      jobId,
    });

    return ResponseServer.success(
      res,
      200,
      isDeleted,
      'Bookmark deleted successfully',
    );
  };
}
