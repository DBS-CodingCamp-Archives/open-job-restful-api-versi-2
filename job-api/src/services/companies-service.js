import { v4 as uuidv4 } from 'uuid';
import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import CompaniesRepository from '../repositories/companies-repository.js';
import CacheService from '../cache/cache-service.js';
import CacheKey from '../cache/cache-key.js';

export default class CompaniesService {
  constructor() {
    this.companiesRepository = new CompaniesRepository();
    this.cacheService = new CacheService();
    this.cacheKey = CacheKey;
  }

  createCompany = async ({ name, description, location, createdBy }) => {
    const id = uuidv4();

    const company = await this.companiesRepository.createCompany({
      id,
      name,
      description,
      createdBy,
      location,
    });

    if (!company) {
      throw new InvariantError('Failed to create company');
    }

    await this.cacheService.delete(this.cacheKey.company(id));

    return company;
  };

  findAllCompanies = async () => {
    const result = await this.companiesRepository.getAllCompanies();

    return result;
  };

  findCompanyById = async (id) => {
    const keyCompanyCache = this.cacheKey.company(id);

    const companyCached = await this.cacheService.get(keyCompanyCache);

    if (companyCached) {
      return { company: companyCached, fromCache: true };
    }

    const company = await this.companiesRepository.getCompanyById(id);

    if (!company) {
      throw new NotFoundError('Company not found');
    }

    await this.cacheService.set(keyCompanyCache, company);

    return { company, fromCache: false };
  };

  updateCompany = async ({ id, name, description, location, createdBy }) => {
    const updatedAt = new Date();

    const checkIsOwner = await this.companiesRepository.isOwnerCompany({
      companyId: id,
      createdBy,
    });

    if (!checkIsOwner) {
      throw new InvariantError('You are not the owner of this company');
    }

    const company = await this.companiesRepository.updateCompany({
      id,
      name,
      description,
      location,
      updatedAt,
    });

    if (!company) {
      throw new InvariantError('Failed to update company');
    }

    await this.cacheService.delete(this.cacheKey.company(id));

    return company;
  };

  deleteCompany = async ({ id, createdBy }) => {
    const checkIsOwner = await this.companiesRepository.isOwnerCompany({
      companyId: id,
      createdBy,
    });

    if (!checkIsOwner) {
      throw new InvariantError('You are not the owner of this company');
    }

    const company = await this.companiesRepository.deleteCompany(id);

    if (!company) {
      throw new InvariantError('Failed to delete company');
    }

    await this.cacheService.delete(this.cacheKey.company(id));

    return company;
  };
}
