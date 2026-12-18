
import API from "./api";
import type {
  Email,
  EmailStats,
  ScheduleEmailPayload,
} from "../types";

export const emailService = {
  async getScheduled(): Promise<Email[]> {
    const response = await API.get("/emails/scheduled");
    return response.data.emails;
  },

  async getSent(): Promise<Email[]> {
    const response = await API.get("/emails/sent");
    return response.data.emails;
  },

  async getStats(): Promise<EmailStats> {
    const response = await API.get("/emails/stats");
    return response.data.stats;
  },

  async schedule(payload: ScheduleEmailPayload) {
    const response = await API.post("/emails/schedule", payload);
    return response.data;
  },
};
