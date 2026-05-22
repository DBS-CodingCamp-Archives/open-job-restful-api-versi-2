import { v4 as uuidv4 } from 'uuid';
import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import BookmarksRepository from '../repositories/bookmarks-repository.js';
import CacheService from '../cache/cache-service.js';
import CacheKey from '../cache/cache-key.js';
export default class BookmarksService {
  constructor() {
    this.bookmarksRepository = new BookmarksRepository();
    this.cacheService = new CacheService();
    this.cacheKey = CacheKey;
  }

  createBookmark = async ({ userId, jobId }) => {
    const id = uuidv4();
    const createdAt = new Date();

    const bookmark = await this.bookmarksRepository.createBookmark({
      id,
      userId,
      jobId,
      createdAt,
    });

    if (!bookmark) {
      throw new InvariantError('Bookmark is failed to create');
    }

    await this.cacheService.delete(this.cacheKey.bookmarksUser(userId));

    return bookmark;
  };

  getAllBookmarksUser = async ({ userId }) => {
    const keyBookmarksUserCache = this.cacheKey.bookmarksUser(userId);

    const bookmarksUserCached = await this.cacheService.get(
      keyBookmarksUserCache,
    );

    if (bookmarksUserCached) {
      return { bookmarks: bookmarksUserCached, fromCache: true };
    }

    const bookmarks = await this.bookmarksRepository.getBookmarksUser({
      userId,
    });

    if (!bookmarks) {
      throw new NotFoundError('Bookmarks is not found');
    }

    await this.cacheService.set(keyBookmarksUserCache, bookmarks);

    return { bookmarks, fromCache: false };
  };

  getBookmarkById = async ({ id, jobId }) => {
    const bookmark = await this.bookmarksRepository.getBookmarkById({
      id,
      jobId,
    });

    if (!bookmark) {
      throw new NotFoundError('Bookmark is not found');
    }

    return bookmark;
  };

  deleteBookmarkUser = async ({ userId, jobId }) => {
    const isDeleted = await this.bookmarksRepository.deleteBookmarkUser({
      userId,
      jobId,
    });

    if (!isDeleted) {
      throw new InvariantError('Bookmark is failed to delete');
    }

    await this.cacheService.delete(this.cacheKey.bookmarksUser(userId));

    return isDeleted;
  };
}
