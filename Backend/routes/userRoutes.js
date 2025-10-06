import { Router } from "express";
import {
  registerUser,
  loginUser,
  // logoutUser,
  forgetPassword,
  getOrdersController,
  getAllOrdersController,
  updateProfileController,
  orderStatusController,
} from "../controllers/userController.js";
import { isAdmin, requireSignIn } from "../middlewares/userAuth.js";
const router = Router();

//Register User
router.post("/register", registerUser);

//Login User
router.post("/login", loginUser);

//Logout User
// router.get("/logout", requireSignIn, logoutUser);

// Forget User

router.post("/forgot-password", forgetPassword);

//protected user - routes
router.get("/user-auth", requireSignIn, (req, res) => {
  res.status(200).send({
    ok: true,
  });
});

//protected admin - routes
router.get("/admin-auth", requireSignIn, isAdmin, (req, res) => {
  res.status(200).json({
    ok: true,
  });
});

//update profile
router.put("/profile", requireSignIn, updateProfileController);

//orders
router.get("/orders", requireSignIn, getOrdersController);

//all orders
router.get("/all-orders", requireSignIn, isAdmin, getAllOrdersController);

// order status update
router.put(
  "/order-status/:orderId",
  requireSignIn,
  isAdmin,
  orderStatusController
);
export default router;
