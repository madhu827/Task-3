import express from "express";

import protect from "../middleware/authMiddleware.js";

import admin from "../middleware/adminMiddleware.js";

import upload from "../middleware/uploadMiddleware.js";

import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router =
  express.Router();

// Admin only
router.get(
  "/",
  protect,
  admin,
  getUsers
);

router.get(
  "/:id",
  protect,
  getUserById
);

router.put(
  "/:id",
  protect,
  upload.single(
    "profilePic"
  ),
  updateUser
);

router.delete(
  "/:id",
  protect,
  deleteUser
);

export default router;