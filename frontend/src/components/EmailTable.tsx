
import { Mail, Trash2, Clock } from "lucide-react";

interface Email {
  id: number | string;
  to?: string;
  recipient?: string;
  subject: string;
  body?: string;
  status?: string;
  scheduledAt?: string;
  createdAt?: string;
}

interface EmailTableProps {
  emails: Email[];
  onDelete?: (id: number | string) => void;
}

function EmailTable({ emails, onDelete }: EmailTableProps) {
  if (emails.length === 0) {
    return (
      <div className="empty-state">
        <Mail size={40} />
        <h3>No emails found</h3>
        <p>Your emails will appear here.</p>
      </div>
    );
  }

  return (
    <div className="email-table-wrapper">
      <table className="email-table">
        <thead>
          <tr>
            <th>Recipient</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {emails.map((email) => (
            <tr key={email.id}>
              <td>{email.to || email.recipient || "N/A"}</td>
              <td>{email.subject}</td>
              <td>
                <span className="email-status">
                  {email.status || "Pending"}
                </span>
              </td>
              <td>
                {email.scheduledAt || email.createdAt
                  ? new Date(
                      email.scheduledAt || email.createdAt!
                    ).toLocaleString()
                  : "N/A"}
              </td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => onDelete?.(email.id)}
                >
                  <Trash2 size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmailTable;
