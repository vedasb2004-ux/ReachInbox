
import { Worker } from "bullmq";
import { redisConnection } from "../config/redis";
import { sendEmail } from "../services/email.service";
import { updateEmailStatus } from "../modules/email.module";
import { indexEmail } from "../services/search.service";
import { EmailJobData } from "../types/email.types";

export const emailWorker = new Worker<EmailJobData>(
  "emailQueue",
  async (job) => {
    const { emailId, recipient, subject, body } = job.data;

    try {
      const result = await sendEmail(recipient, subject, body);

      await updateEmailStatus(emailId, "sent");

      try {
  await indexEmail({
    id: emailId,
    recipient,
    subject,
    body,
    status: "sent"
  });
} catch (error) {
  console.error("Elasticsearch indexing failed:", error);
}

      console.log("Email sent:", result.messageId);

      return result;
    } catch (error) {
      if (job.attemptsMade + 1 >= (job.opts.attempts || 1)) {
        await updateEmailStatus(emailId, "failed");
      }

      throw error;
    }
  },
  {
    connection: redisConnection,
    concurrency: 5
  }
);

emailWorker.on("completed", (job) => {
  console.log(`Email job ${job.id} completed`);
});

emailWorker.on("failed", (job, error) => {
  console.error(`Email job ${job?.id} failed:`, error.message);
});
