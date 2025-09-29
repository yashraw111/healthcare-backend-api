import { Router } from "express";
import articleCategoriesController from "../controller/article/categoryController.js";

const router = Router();

// Create a new category
router.route("/category/create").post((req, res, next) => {
  const controller = new articleCategoriesController();
  return controller.createCategory(req, res, next);
});

// Get all categories
router.route("/category/").get((req, res, next) => {
  const controller = new articleCategoriesController();
  return controller.getAllCategories(req, res, next);
});

// Get category by ID
router.route("/category/:id").get((req, res, next) => {
  const controller = new articleCategoriesController();
  return controller.getCategoryById(req, res, next);
});

// Update category by ID
router.route("/category/:id").put((req, res, next) => {
  const controller = new articleCategoriesController();
  return controller.updateCategory(req, res, next);
});

// Soft delete category by ID (set status = 0)
router.route("/category/:id").delete((req, res, next) => {
  const controller = new articleCategoriesController();
  return controller.deleteCategory(req, res, next);
});

export default router;
