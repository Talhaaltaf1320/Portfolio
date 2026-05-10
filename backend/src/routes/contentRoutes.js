import { Router } from "express";
import { getContent, upsertContent } from "../controllers/contentController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.get("/", getContent);
router.put("/:key", protect, upsertContent);

export default router;
