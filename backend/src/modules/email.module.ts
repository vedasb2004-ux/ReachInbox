
import { db } from "../config/db";
import { Email } from "../types/email.types";

export const createEmail = async (email: Email) => {
  const [result]: any = await db.execute(
    `INSERT INTO emails
    (recipient, subject, body, scheduled_at, status)
    VALUES (?, ?, ?, ?, ?)`,
    [
      email.recipient,
      email.subject,
      email.body,
      email.scheduledAt,
      "scheduled"
    ]
  );

  return result.insertId;
};

export const getAllEmails = async () => {
  const [rows] = await db.execute(
    "SELECT * FROM emails ORDER BY created_at DESC"
  );
  return rows;
};

export const getEmailById = async (id: number) => {
  const [rows]: any = await db.execute(
    "SELECT * FROM emails WHERE id = ?",
    [id]
  );
  return rows[0];
};

export const updateEmailStatus = async (id: number, status: string) => {
  await db.execute(
    "UPDATE emails SET status = ? WHERE id = ?",
    [status, id]
  );
};

export const deleteEmail = async (id: number) => {
  const [result]: any = await db.execute(
    "DELETE FROM emails WHERE id = ?",
    [id]
  );
  return result.affectedRows;
};
