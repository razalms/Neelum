import express from "express";
import {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  togglePublishCourse,
} from "../controllers/course.controller.js";

import { isAuth, isAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

/* USER ROUTES */
router.get("/", getAllCourses);
router.get("/:id", getCourseById);

/* ADMIN ROUTES */
router.post("/", isAuth, isAdmin, createCourse);
router.put("/:id", isAuth, isAdmin, updateCourse);
router.delete("/:id", isAuth, isAdmin, deleteCourse);
router.put("/publish/:id", isAuth, isAdmin, togglePublishCourse);

export default router;




