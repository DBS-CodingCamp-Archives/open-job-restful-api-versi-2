import JobsService from '../services/jobs-service.js';
import ResponseServer from '../utils/response-server.js';

export default class JobsController {
  constructor() {
    this.jobsService = new JobsService();
  }

  create = async (req, res) => {
    const {
      title,
      company_id,
      category_id,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
    } = req.validated;

    const result = await this.jobsService.createNewJob({
      title,
      company_id,
      category_id,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
    });

    return ResponseServer.success(res, 201, result, 'Job created successfully');
  };

  getAll = async (req, res) => {
    const { title = '', 'company-name': companyName = '' } = req.query;

    const jobs = await this.jobsService.getAllJobs({ title, companyName });

    return ResponseServer.success(
      res,
      200,
      { jobs },
      'Jobs retrieved successfully',
    );
  };

  getById = async (req, res) => {
    const { id } = req.validatedParams;

    const job = await this.jobsService.getDetailJobById(id);

    return ResponseServer.success(res, 200, job, 'Job retrieved successfully');
  };

  getByIdCompany = async (req, res) => {
    const { companyId } = req.params;

    const jobs = await this.jobsService.getJobsByCompanyId(companyId);

    return ResponseServer.success(
      res,
      200,
      { jobs },
      'Jobs retrieved successfully',
    );
  };

  getByIdCategory = async (req, res) => {
    const { categoryId } = req.params;

    const jobs = await this.jobsService.getJobsByCategoryId(categoryId);

    return ResponseServer.success(
      res,
      200,
      { jobs },
      'Jobs retrieved successfully',
    );
  };

  update = async (req, res) => {
    const { id } = req.validatedParams;
    const jobPayload = req.validated;

    const updatedJob = await this.jobsService.updateJobById(id, jobPayload);

    return ResponseServer.success(
      res,
      200,
      updatedJob,
      'Job updated successfully',
    );
  };

  delete = async (req, res) => {
    const { id } = req.validatedParams;

    await this.jobsService.deleteJobById(id);

    return ResponseServer.success(res, 200, null, 'Job deleted successfully');
  };
}
