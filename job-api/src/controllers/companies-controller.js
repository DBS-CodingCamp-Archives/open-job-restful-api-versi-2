import CompaniesService from '../services/companies-service.js';
import ResponseServer from '../utils/response-server.js';

export default class CompaniesController {
  constructor() {
    this.companiesService = new CompaniesService();
  }

  create = async (req, res) => {
    const { name, description, location } = req.validated;
    const { id: createdBy } = req.user;

    const company = await this.companiesService.createCompany({
      name,
      description,
      location,
      createdBy,
    });

    return ResponseServer.success(
      res,
      201,
      company,
      'Company created successfully',
    );
  };

  getAll = async (req, res) => {
    const companies = await this.companiesService.findAllCompanies();

    return ResponseServer.success(
      res,
      200,
      { companies },
      'Company retrieved successfully',
    );
  };

  getById = async (req, res) => {
    const { id } = req.validatedParams;

    const { company, fromCache } =
      await this.companiesService.findCompanyById(id);

    return ResponseServer.success(
      res,
      200,
      company,
      'Company retrieved successfully',
      fromCache,
    );
  };

  update = async (req, res) => {
    const { id } = req.validatedParams;
    const { name, description, location } = req.validated;
    const { id: createdBy } = req.user;

    const company = await this.companiesService.updateCompany({
      id,
      name,
      description,
      location,
      createdBy,
    });

    return ResponseServer.success(
      res,
      200,
      company,
      'Company updated successfully',
    );
  };

  delete = async (req, res) => {
    const { id } = req.validatedParams;
    const { id: createdBy } = req.user;

    const company = await this.companiesService.deleteCompany({
      id,
      createdBy,
    });

    return ResponseServer.success(
      res,
      200,
      company,
      'Company deleted successfully',
    );
  };
}
