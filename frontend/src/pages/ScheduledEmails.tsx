
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import EmailTable from "../components/EmailTable";
import ComposeModal from "../components/ComposeModal";

function ScheduledEmails() {
  const [showCompose, setShowCompose] = useState(false);

  const [emails, setEmails] = useState([
    {
      id: 1,
      to: "example@gmail.com",
      subject: "Project Update",
      status: "Scheduled",
      scheduledAt: "2026-12-20T10:00:00"
    },
    {
      id: 2,
      to: "test@gmail.com",
      subject: "Meeting Reminder",
      status: "Scheduled",
      scheduledAt: "2026-12-21T14:00:00"
    }
  ]);

  const deleteEmail = (id: number | string) => {
    setEmails((previous) =>
      previous.filter((email) => email.id !== id)
    );
  };

  return (
    <div className="dashboard-layout">
      <Sidebar onCompose={() => setShowCompose(true)} />

      <main className="main-content">
        <Navbar />

        <section className="page-content">
          <div className="page-heading">
            <div>
              <h1>Scheduled Emails</h1>
              <p>Manage your upcoming scheduled emails.</p>
            </div>

            <span className="count-badge">
              {emails.length} Scheduled
            </span>
          </div>

          <EmailTable
            emails={emails}
            onDelete={deleteEmail}
          />
        </section>
      </main>

      {showCompose && (
        <ComposeModal
          onClose={() => setShowCompose(false)}
        />
      )}
    </div>
  );
}

export default ScheduledEmails;
