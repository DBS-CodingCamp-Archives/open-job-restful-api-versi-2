import amqp from 'amqplib';
import { ENV } from '../utils/env.js';

export default class RabbitMQService {
  constructor() {
    this.connection = null;
    this.channel = null;
  }

  getAmqpUrl = () => {
    const host = ENV.RABBITMQ_HOST;
    const port = ENV.RABBITMQ_PORT;
    const user = ENV.RABBITMQ_USER;
    const password = ENV.RABBITMQ_PASSWORD;

    return `amqp://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}`;
  };

  connect = async () => {
    if (this.connection) {
      return this.connection;
    }

    const amqpUrl = this.getAmqpUrl();

    this.connection = await amqp.connect(amqpUrl);

    this.connection.on('close', () => {
      this.connection = null;
      this.channel = null;
    });

    this.connection.on('error', () => {
      this.connection = null;
      this.channel = null;
    });

    return this.connection;
  };

  createChannel = async ({ prefetch = 1 } = {}) => {
    if (this.channel) {
      return this.channel;
    }

    const connection = await this.connect();

    this.channel = await connection.createChannel();

    this.channel.prefetch(prefetch); // Limit unacknowledged messages to 1 per consumer

    return this.channel;
  };

  assertQueue = async (queueName, options = {}) => {
    const channel = await this.createChannel();

    await channel.assertQueue(queueName, {
      durable: true,
      ...options,
    });
  };

  publish = async (queueName, payload, options = {}) => {
    const channel = await this.createChannel();

    await this.assertQueue(queueName);

    const message = Buffer.from(JSON.stringify(payload));

    return channel.sendToQueue(queueName, message, {
      persistent: true,
      contentType: 'application/json',
      ...options,
    });
  };

  close = async () => {
    if (this.channel) {
      await this.channel.close();
      this.channel = null;
    }

    if (this.connection) {
      await this.connection.close();
      this.connection = null;
    }
  };
}
