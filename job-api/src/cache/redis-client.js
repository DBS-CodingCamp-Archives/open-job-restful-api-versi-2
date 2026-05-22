import { createClient } from 'redis';
import { ENV } from '../utils/env.js';

let sharedRedisClient = null;
let sharedConnectPromise = null;

export default class RedisClient {
  constructor() {
    if (!sharedRedisClient) {
      sharedRedisClient = createClient({
        socket: {
          host: ENV.REDIS_HOST,
        },
      });

      sharedRedisClient.on('error', (error) => {
        console.error('[redis] client error:', error.message);
      });

      sharedRedisClient.on('reconnecting', () => {
        console.warn('[redis] reconnecting...');
      });

      sharedRedisClient.on('ready', () => {
        console.log('[redis] ready');
      });
    }

    this._client = sharedRedisClient;
  }

  async connect() {
    if (this._client.isReady) {
      return this._client;
    }

    if (!sharedConnectPromise) {
      sharedConnectPromise = this._client.connect().catch((error) => {
        sharedConnectPromise = null;
        throw error;
      });
    }

    await sharedConnectPromise;

    return this._client;
  }

  getClient() {
    return this._client;
  }
}
