
import { Queue } from "bullmq";
import { redisConnection } from "../config/redis";
import { EmailJobData } from "../types/email.types";

export const emailQueue = new Queue<EmailJobData>(
  "emailQueue",
  {
    connection: redisConnection
  }
);

export const scheduleEmailJob = async (
  emailData: EmailJobData,
  scheduledAt: Date
) => {
  const delay = Math.max(0, scheduledAt.getTime() - Date.now());

  return await emailQueue.add(
    "sendEmail",
    emailData,
    {
      delay,
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 5000
      },
      removeOnComplete: 100,
      removeOnFail: 500
    }
  );
};
