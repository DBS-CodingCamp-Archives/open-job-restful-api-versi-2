import { v4 as uuidv4 } from 'uuid';
import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import JobsRepository from '../repositories/jobs-repository.js';
import { checkFormatUuid } from '../utils/check-format-uuid.js';

export default class JobsService {
  constructor() {
    this.jobsRepository = new JobsRepository();
  }

  getJobsByValidUuid = async (id, fetcher) => {
    if (!checkFormatUuid(id)) {
      return [];
    }

    return fetcher(id);
  };

  createNewJob = async (jobData) => {
    const id = uuidv4();
    const createdAt = new Date();
    const updatedAt = createdAt;

    const result = await this.jobsRepository.createJob({
      ...jobData,
      id,
      created_at: createdAt,
      updated_at: updatedAt,
    });

    if (!result) {
      throw new InvariantError('Failed to create job');
    }

    return result;
  };

  getAllJobs = async ({ title, companyName }) => {
    return this.jobsRepository.getJobs({
      title,
      companyName,
    });
  };

  getDetailJobById = async (id) => {
    const result = await this.jobsRepository.getJobById(id);

    if (!result) {
      throw new NotFoundError('Job not found');
    }

    return result;
  };

  getJobsByCompanyId = async (companyId) => {
    return this.getJobsByValidUuid(
      companyId,
      this.jobsRepository.getJobsByCompanyId,
    );
  };

  getJobsByCategoryId = async (categoryId) => {
    return this.getJobsByValidUuid(
      categoryId,
      this.jobsRepository.getJobsByCategoryId,
    );
  };

  updateJobById = async (id, jobPayloadUpdate) => {
    const updatedAt = new Date();

    const jobPayloadWithTimestamp = {
      ...jobPayloadUpdate,
      updated_at: updatedAt,
    };

    const result = await this.jobsRepository.updateJob(
      id,
      jobPayloadWithTimestamp,
    );

    if (!result) {
      throw new InvariantError('Failed to update job');
    }

    return result;
  };

  deleteJobById = async (id) => {
    const result = await this.jobsRepository.deleteJob(id);

    if (!result) {
      throw new NotFoundError('Job not found');
    }

    return result;
  };
}
