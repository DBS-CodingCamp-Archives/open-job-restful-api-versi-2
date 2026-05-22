import { APPLICATION_CREATED_QUEUE } from '../constants/queue-name.js';
import ApplicationsRepository from '../repositories/applications-repository.js';
import MailService from '../services/mail-service.js';
import RabbitMQService from '../services/rabbitmq-service.js';

class ApplicationConsumer {
  constructor() {
    this.rabbitMQService = new RabbitMQService();
    this.applicationsRepository = new ApplicationsRepository();
    this.mailService = new MailService();

    this.messageHandler = this.messageHandler.bind(this);
  }

  async messageHandler(payload) {
    const { application_id: applicationId } = payload;

    if (!applicationId) {
      throw new Error('Invalid message payload: application_id is required');
    }

    const notification =
      await this.applicationsRepository.getApplicationNotificationById(
        applicationId,
      );

    if (!notification) {
      throw new Error(
        `Application notification data not found for id: ${applicationId}`,
      );
    }

    await this.mailService.sendApplicationNotification({
      from: notification.applicant_email,
      ownerEmail: notification.owner_email,
      ownerName: notification.owner_name,
      applicantName: notification.applicant_name,
      applicantEmail: notification.applicant_email,
      jobTitle: notification.job_title,
      companyName: notification.company_name,
      applicationDate: notification.application_date,
    });

    console.log(
      `[Application Consumer] Email sent for application: ${applicationId}`,
    );
  }

  async start() {
    await this.rabbitMQService.consume(
      APPLICATION_CREATED_QUEUE,
      this.messageHandler,
      { nackRequeue: false },
    );
  }

  async shutdown() {
    const closeHandler = async () => {
      console.log('[Application Consumer] Shutting down...');

      await this.rabbitMQService.close();
      process.exit(0);
    };

    process.on('SIGINT', closeHandler);
    process.on('SIGTERM', closeHandler);
  }
}

(async () => {
  try {
    const consumer = new ApplicationConsumer();

    await Promise.all([consumer.start(), consumer.shutdown()]);
  } catch (error) {
    console.error('[Application Consumer] Failed to start consuming:', error);
    process.exit(1);
  }
})();
