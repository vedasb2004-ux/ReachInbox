
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import EmailTable from "../components/EmailTable";
import ComposeModal from "../components/ComposeModal";

function SentEmails() {
  const [showCompose, setShowCompose] = useState(false);

  const [emails] = useState([
    {
      id: 1,
      to: "john@gmail.com",
      subject: "Welcome to ReachInbox",
      status: "Sent",
      createdAt: "2026-12-17T10:30:00"
    },
    {
      id: 2,
      to: "smith@gmail.com",
      subject: "Project Discussion",
      status: "Sent",
      createdAt: "2026-12-17T12:00:00"
    }
  ]);

  return (
    <div className="dashboard-layout">
      <Sidebar onCompose={() => setShowCompose(true)} />

      <main className="main-content">
        <Navbar />

        <section className="page-content">
          <div className="page-heading">
            <div>
              <h1>Sent Emails</h1>
              <p>View all your successfully sent emails.</p>
            </div>

            <span className="count-badge">
              {emails.length} Sent
            </span>
          </div>

          <EmailTable emails={emails} />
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

export default SentEmails;
