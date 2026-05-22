import ApplicationsService from '../services/applications-service.js';
import ResponseServer from '../utils/response-server.js';

export default class ApplicationsController {
  constructor() {
    this.applicationsService = new ApplicationsService();
  }

  create = async (req, res) => {
    const { user_id, job_id, status } = req.validated;

    const application = await this.applicationsService.applyForJob({
      userId: user_id,
      jobId: job_id,
      status,
    });

    return ResponseServer.success(
      res,
      201,
      application,
      'Successfully applied for job',
    );
  };

  getAll = async (req, res) => {
    const applications = await this.applicationsService.getAllApplications();

    return ResponseServer.success(
      res,
      200,
      { applications },
      'Successfully retrieved all applications',
    );
  };

  getById = async (req, res) => {
    const { id } = req.validatedParams;

    const { application, fromCache } =
      await this.applicationsService.getApplicationById(id);

    return ResponseServer.success(
      res,
      200,
      application,
      'Successfully retrieved application',
      fromCache,
    );
  };

  getByUserId = async (req, res) => {
    const { userId } = req.params;

    const { applications, fromCache } =
      await this.applicationsService.getApplicationsByUserId(userId);

    return ResponseServer.success(
      res,
      200,
      { applications },
      'Successfully retrieved applications',
      fromCache,
    );
  };

  getByJobId = async (req, res) => {
    const { jobId } = req.params;

    const { applications, fromCache } =
      await this.applicationsService.getApplicationsByJobId(jobId);

    return ResponseServer.success(
      res,
      200,
      { applications },
      'Successfully retrieved applications',
      fromCache,
    );
  };

  updateStatus = async (req, res) => {
    const { id } = req.validatedParams;
    const { status } = req.validated;

    const application = await this.applicationsService.updateStatusApplication({
      id,
      status,
    });

    return ResponseServer.success(
      res,
      200,
      application,
      'Successfully updated application status',
    );
  };

  delete = async (req, res) => {
    const { id } = req.validatedParams;

    const application = await this.applicationsService.deleteApplication(id);

    return ResponseServer.success(
      res,
      200,
      application,
      'Successfully deleted application',
    );
  };
}
