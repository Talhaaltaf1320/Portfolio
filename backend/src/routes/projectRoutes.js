import { Router } from "express";
import {
  createProject,
  deleteProject,
  getProjects,
  getPublicProjects,
  updateProject,
} from "../controllers/projectController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.get("/public", getPublicProjects);
router.get("/", protect, getProjects);
router.post("/", protect, createProject);
router.put("/:id", protect, updateProject);
router.delete("/:id", protect, deleteProject);

export default router;
