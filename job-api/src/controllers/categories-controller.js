import CategoriesService from '../services/categories-service.js';
import ResponseServer from '../utils/response-server.js';

export default class CategoriesController {
  constructor() {
    this.categoriesService = new CategoriesService();
  }

  create = async (req, res) => {
    const { name } = req.validated;

    const category = await this.categoriesService.addNewCategory(name);

    return ResponseServer.success(
      res,
      201,
      category,
      'Category created successfully',
    );
  };

  getAll = async (req, res) => {
    const categories = await this.categoriesService.findAllCategories();

    return ResponseServer.success(
      res,
      200,
      { categories },
      'Categories retrieved successfully',
    );
  };

  getById = async (req, res) => {
    const { id } = req.validatedParams;

    const category = await this.categoriesService.findCategoryById(id);

    return ResponseServer.success(
      res,
      200,
      category,
      'Category retrieved successfully',
    );
  };

  update = async (req, res) => {
    const { id } = req.validatedParams;
    const { name } = req.validated;

    const category = await this.categoriesService.updateCategory({ id, name });

    return ResponseServer.success(
      res,
      200,
      category,
      'Category updated successfully',
    );
  };

  delete = async (req, res) => {
    const { id } = req.validatedParams;

    const category = await this.categoriesService.deleteCategory(id);

    return ResponseServer.success(
      res,
      200,
      category,
      'Category deleted successfully',
    );
  };
}
