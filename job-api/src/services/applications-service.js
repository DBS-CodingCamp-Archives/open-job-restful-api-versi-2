import { v4 as uuidv4 } from 'uuid';
import CacheKey from '../cache/cache-key.js';
import CacheService from '../cache/cache-service.js';
import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import { APPLICATION_CREATED_QUEUE } from '../queue/queue-name.js';
import RabbitMQService from '../queue/rabitmq-service.js';
import ApplicationsRepository from '../repositories/applications-repository.js';
import { checkFormatUuid } from '../utils/check-format-uuid.js';

export default class ApplicationsService {
  constructor() {
    this.applicationsRepository = new ApplicationsRepository();
    this.cacheService = new CacheService();
    this.cacheKey = CacheKey;
    this.rabbitMQService = new RabbitMQService();
  }

  getApplicationsByValidUuid = async (id, fetcher) => {
    if (!checkFormatUuid(id)) {
      return [];
    }

    return fetcher(id);
  };

  applyForJob = async ({ userId, jobId, status }) => {
    const isDuplicate =
      await this.applicationsRepository.checkDuplicateApplication({
        userId,
        jobId,
      });

    if (isDuplicate) {
      throw new InvariantError('You have already applied for this job');
    }

    const id = uuidv4();
    const createdAt = new Date();
    const updatedAt = createdAt;

    const application = await this.applicationsRepository.createApplication({
      id,
      userId,
      jobId,
      status,
      createdAt,
      updatedAt,
    });

    if (!application) {
      throw new InvariantError('Failed to apply for job');
    }

    await this.cacheService.delete(this.cacheKey.applicationsByUser(userId));
    await this.cacheService.delete(this.cacheKey.applicationsByJob(jobId));

    await this.rabbitMQService.publish(APPLICATION_CREATED_QUEUE, {
      application_id: application.id,
    });

    return application;
  };

  getAllApplications = async () => {
    return this.applicationsRepository.getApplications();
  };

  getApplicationById = async (id) => {
    const keyApplication = this.cacheKey.application(id);

    const applicationCached = await this.cacheService.get(keyApplication);

    if (applicationCached) {
      return { application: applicationCached, fromCache: true };
    }

    const application =
      await this.applicationsRepository.getApplicationById(id);

    if (!application) {
      throw new NotFoundError('Application not found');
    }

    await this.cacheService.set(keyApplication, application);

    return { application, fromCache: false };
  };

  getApplicationsByUserId = async (userId) => {
    const keyApplicationsByUser = this.cacheKey.applicationsByUser(userId);

    const applicationsByUserCached = await this.cacheService.get(
      keyApplicationsByUser,
    );

    if (applicationsByUserCached) {
      return { applications: applicationsByUserCached, fromCache: true };
    }

    const applications = await this.getApplicationsByValidUuid(
      userId,
      this.applicationsRepository.getApplicationsByUserId,
    );

    await this.cacheService.set(keyApplicationsByUser, applications);

    return { applications, fromCache: false };
  };

  getApplicationsByJobId = async (jobId) => {
    const keyApplicationsByJob = this.cacheKey.applicationsByJob(jobId);

    const applicationsByJobCached =
      await this.cacheService.get(keyApplicationsByJob);

    if (applicationsByJobCached) {
      return { applications: applicationsByJobCached, fromCache: true };
    }

    const applications = await this.getApplicationsByValidUuid(
      jobId,
      this.applicationsRepository.getApplicationsByJobId,
    );

    await this.cacheService.set(keyApplicationsByJob, applications);

    return { applications, fromCache: false };
  };

  updateStatusApplication = async ({ id, status }) => {
    const updatedAt = new Date();

    const application =
      await this.applicationsRepository.updateStatusApplication({
        id,
        status,
        updatedAt,
      });

    if (!application) {
      throw new InvariantError('Failed to update application status');
    }

    await this.cacheService.delete(this.cacheKey.application(id));
    await this.cacheService.delete(
      this.cacheKey.applicationsByUser(application.userId),
    );
    await this.cacheService.delete(
      this.cacheKey.applicationsByJob(application.jobId),
    );

    return application;
  };

  deleteApplication = async (id) => {
    const application = await this.applicationsRepository.deleteApplication(id);

    if (!application) {
      throw new NotFoundError('Application not found');
    }

    await this.cacheService.delete(this.cacheKey.application(id));
    await this.cacheService.delete(
      this.cacheKey.applicationsByUser(application.userId),
    );
    await this.cacheService.delete(
      this.cacheKey.applicationsByJob(application.jobId),
    );

    return application;
  };
}
