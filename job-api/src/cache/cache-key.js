export default class CacheKey {
  static application(id) {
    return `applications:${id}`;
  }

  static applicationsByUser(userId) {
    return `applications:user:${userId}`;
  }

  static applicationsByJob(jobId) {
    return `applications:job:${jobId}`;
  }

  static user(id) {
    return `users:${id}`;
  }

  static company(id) {
    return `companies:${id}`;
  }

  static bookmarksUser(userId) {
    return `bookmarks:user:${userId}`;
  }
}
