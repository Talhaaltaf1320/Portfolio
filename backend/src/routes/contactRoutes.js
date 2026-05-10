import { Router } from "express";
import { body } from "express-validator";
import { getContacts, submitContact } from "../controllers/contactController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.post(
  "/",
  [body("name").notEmpty(), body("email").isEmail(), body("message").isLength({ min: 10 })],
  submitContact
);
router.get("/", protect, getContacts);

export default router;
