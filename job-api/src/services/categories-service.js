import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import CategoriesRepository from '../repositories/categories-repository.js';
import { v4 as uuidv4 } from 'uuid';

export default class CategoriesService {
  constructor() {
    this.categoriesRepository = new CategoriesRepository();
  }

  addNewCategory = async (name) => {
    const id = uuidv4();
    const createdAt = new Date();
    const updatedAt = createdAt;

    const result = await this.categoriesRepository.createCategory({
      id,
      name,
      createdAt,
      updatedAt,
    });

    if (!result) {
      throw new InvariantError('Failed to create category');
    }

    return result;
  };

  findAllCategories = async () => {
    const categories = await this.categoriesRepository.getAllCategories();

    if (!categories) {
      throw new InvariantError('Failed to retrieve categories');
    }

    return categories;
  };

  findCategoryById = async (id) => {
    const category = await this.categoriesRepository.getCategoryById(id);

    if (!category) {
      throw new NotFoundError('Category not found');
    }

    return category;
  };

  updateCategory = async ({ id, name }) => {
    const updatedAt = new Date();

    const result = await this.categoriesRepository.updateCategory({
      id,
      name,
      updatedAt,
    });

    if (!result) {
      throw new InvariantError('Failed to update category');
    }

    return result;
  };

  deleteCategory = async (id) => {
    const result = await this.categoriesRepository.deleteCategory(id);

    if (!result) {
      throw new InvariantError('Failed to delete category');
    }

    return result;
  };
}
