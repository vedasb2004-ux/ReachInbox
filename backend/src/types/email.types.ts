
export interface Email {
  id?: number;
  recipient: string;
  subject: string;
  body: string;
  scheduledAt: Date;
  status?: "scheduled" | "sent" | "failed" | "cancelled";
  createdAt?: Date;
}

export interface ScheduleEmailRequest {
  recipient: string;
  subject: string;
  body: string;
  scheduledAt: string;
}

export interface EmailJobData {
  emailId: number;
  recipient: string;
  subject: string;
  body: string;
}

export interface EmailResponse {
  success: boolean;
  message: string;
  data?: unknown;
}
