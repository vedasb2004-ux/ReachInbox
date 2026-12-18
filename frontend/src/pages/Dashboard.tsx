
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ComposeModal from "../components/ComposeModal";

function Dashboard() {
  const [showCompose, setShowCompose] = useState(false);

  return (
    <div className="dashboard-layout">
      <Sidebar onCompose={() => setShowCompose(true)} />

      <main className="main-content">
        <Navbar />

        <div style={{ padding: "30px" }}>
          <h2>Welcome to ReachInbox</h2>
          <p>Your email management dashboard.</p>
        </div>
      </main>

      {showCompose && (
        <ComposeModal onClose={() => setShowCompose(false)} />
      )}
    </div>
  );
}

export default Dashboard;
