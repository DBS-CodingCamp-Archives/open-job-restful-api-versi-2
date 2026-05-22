import RedisClient from './redis-client.js';

export default class CacheService {
  constructor() {
    this._redis = new RedisClient();
    this._redisClient = this._redis.getClient();
    this.defaultTTL = 3600; // Default Time To Live in seconds (1 hour)
  }

  _logCacheFallback = (operation, key, error) => {
    console.warn(
      `[cache] ${operation} failed for key "${key}". Falling back to database. Reason: ${error.message}`,
    );
  };

  _logCacheHit = (operation, key) => {
    console.log(`[cache] ${operation} hit for key "${key}"`);
  };

  _ensureConnection = async (operation, key) => {
    try {
      await this._redis.connect();

      return true;
    } catch (error) {
      this._logCacheFallback(operation, key, error);

      return false;
    }
  };

  _safeParseJson = (rawValue, key) => {
    try {
      return JSON.parse(rawValue);
    } catch (error) {
      this._logCacheFallback('parse', key, error);

      return null;
    }
  };

  _executeCacheOperation = async (operation, key, action) => {
    await this._ensureConnection(operation, key);

    try {
      await action();

      this._logCacheHit(operation, key);

      return true;
    } catch (error) {
      this._logCacheFallback(operation, key, error);

      return false;
    }
  };

  async get(key) {
    await this._ensureConnection('get', key);

    try {
      const value = await this._redisClient.get(key);

      if (!value) {
        return null;
      }

      this._logCacheHit('get', key);

      return this._safeParseJson(value, key);
    } catch (error) {
      this._logCacheFallback('get', key, error);

      return null;
    }
  }

  async set(key, value, ttl = this.defaultTTL) {
    return this._executeCacheOperation('set', key, async () => {
      await this._redisClient.set(key, JSON.stringify(value), {
        EX: ttl,
      });
    });
  }

  async delete(key) {
    return this._executeCacheOperation('del', key, async () => {
      await this._redisClient.del(key);
    });
  }
}
