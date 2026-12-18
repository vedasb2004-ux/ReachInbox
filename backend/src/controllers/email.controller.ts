
import { Request, Response, NextFunction } from "express";
import {
  createEmail,
  getAllEmails,
  getEmailById,
  updateEmailStatus,
  deleteEmail
} from "../modules/email.module";
import { scheduleEmailJob } from "../queues/email.queue";
import { searchEmails } from "../services/search.service";

export const scheduleEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { recipient, subject, body, scheduledAt } = req.body;

    const emailId = await createEmail({
      recipient,
      subject,
      body,
      scheduledAt: new Date(scheduledAt)
    });

    await scheduleEmailJob(
      {
        emailId,
        recipient,
        subject,
        body
      },
      new Date(scheduledAt)
    );

    res.status(201).json({
      success: true,
      message: "Email scheduled successfully",
      emailId
    });
  } catch (error) {
    next(error);
  }
};

export const getEmails = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const emails = await getAllEmails();

    res.json({
      success: true,
      data: emails
    });
  } catch (error) {
    next(error);
  }
};

export const getEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const email = await getEmailById(Number(req.params.id));

    if (!email) {
      res.status(404).json({
        success: false,
        message: "Email not found"
      });
      return;
    }

    res.json({
      success: true,
      data: email
    });
  } catch (error) {
    next(error);
  }
};

export const removeEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const deleted = await deleteEmail(Number(req.params.id));

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Email not found"
      });
      return;
    }

    res.json({
      success: true,
      message: "Email deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

export const searchEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const query = String(req.query.q || "");

    if (!query.trim()) {
      res.status(400).json({
        success: false,
        message: "Search query is required"
      });
      return;
    }

    const results = await searchEmails(query);

    res.json({
      success: true,
      data: results
    });
  } catch (error) {
    next(error);
  }
};
