
import { useState } from "react";
import { X } from "lucide-react";

interface ComposeModalProps {
  onClose: () => void;
}

function ComposeModal({ onClose }: ComposeModalProps) {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="modal-overlay">
      <div className="compose-modal">
        <div className="modal-header">
          <h2>Compose Email</h2>
          <button onClick={onClose}><X /></button>
        </div>

        <input
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <input placeholder="CC / BCC" />

        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <textarea
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="compose-actions">
          <button className="send-btn">Send Email</button>
          <button className="schedule-btn">Schedule</button>
        </div>
      </div>
    </div>
  );
}

export default ComposeModal;
