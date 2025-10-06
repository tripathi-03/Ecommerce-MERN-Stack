import express from "express";
import { isAdmin, requireSignIn } from "../middlewares/userAuth.js";
import {
  brainTreePaymentController,
  braintreeTokenController,
  createProductController,
  deleteProductController,
  getProductController,
  photoController,
  productCategoryController,
  productCountController,
  productFiltersController,
  productListController,
  realtedProductController,
  searchProductController,
  singleProductController,
  updateProductController,
} from "../controllers/productController.js";
import formiddable from "express-formidable";

const router = express.Router();

//Create  product
router.post(
  "/create-product",
  requireSignIn,
  isAdmin,
  formiddable(),
  createProductController
);

//Get all products
router.get("/get-product", getProductController);

//Get a single product
router.get("/get-product/:slug", singleProductController);

//Get photo
router.get("/product-photo/:pid", photoController);

//delete product
router.delete("/delete-product/:pid", deleteProductController);

//Update product
router.put("/update-product/:pid", formiddable(), updateProductController);

//filter product
router.post("/product-filters", productFiltersController);

//product count
router.get("/product-count", productCountController);

//product per page
router.get("/product-list/:page", productListController);

//search product
router.get("/search/:keyword", searchProductController);

//similar product
router.get("/related-product/:pid/:cid", realtedProductController);

//category wise product
router.get("/product-category/:slug", productCategoryController);

//payments routes
//token
router.get("/braintree/token", braintreeTokenController);

//payments
router.post("/braintree/payment", requireSignIn, brainTreePaymentController);
export default router;
