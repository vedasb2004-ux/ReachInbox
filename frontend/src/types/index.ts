
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Email {
  id: number | string;
  email: string;
  subject: string;
  body?: string;
  scheduledAt?: string;
  sentAt?: string;
  status: "scheduled" | "sent" | "failed" | "pending";
}

export interface EmailStats {
  totalEmails: number;
  scheduledEmails: number;
  sentEmails: number;
}

export interface ScheduleEmailPayload {
  subject: string;
  body: string;
  recipients: string[];
  startTime: string;
  delayBetweenEmails: number;
  hourlyLimit: number;
}
