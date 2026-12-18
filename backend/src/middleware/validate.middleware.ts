
import { Request, Response, NextFunction } from "express";
import { validateEmail } from "../utils/validateEmail";
import { isValidScheduleDate } from "../utils/date";

export const validateScheduleEmail = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { recipient, subject, body, scheduledAt } = req.body;

  if (!recipient || !validateEmail(recipient)) {
    return res.status(400).json({
      success: false,
      message: "Valid recipient email is required"
    });
  }

  if (!subject || !body || !scheduledAt) {
    return res.status(400).json({
      success: false,
      message: "Subject, body and scheduledAt are required"
    });
  }

  if (!isValidScheduleDate(scheduledAt)) {
    return res.status(400).json({
      success: false,
      message: "Scheduled date must be in the future"
    });
  }

  next();
};
