
import { Router } from "express";
import {
  scheduleEmail,
  getEmails,
  getEmail,
  removeEmail,
  searchEmail
} from "../controllers/email.controller";
import { validateScheduleEmail } from "../middleware/validate.middleware";

const router = Router();

router.post("/schedule", validateScheduleEmail, scheduleEmail);
router.get("/", getEmails);
router.get("/search", searchEmail);
router.get("/:id", getEmail);
router.delete("/:id", removeEmail);

export default router;
