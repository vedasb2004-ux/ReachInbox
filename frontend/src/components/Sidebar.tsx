
import { NavLink } from "react-router-dom";
import {
  Inbox,
  Send,
  Clock,
  FileText,
  Trash2,
  Plus,
  Mail
} from "lucide-react";

interface SidebarProps {
  onCompose: () => void;
}

function Sidebar({ onCompose }: SidebarProps) {
  const menuItems = [
    { name: "Inbox", path: "/", icon: Inbox },
    { name: "Sent", path: "/sent", icon: Send },
    { name: "Scheduled", path: "/scheduled", icon: Clock },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Mail size={22} />
        </div>
        <h2>ReachInbox</h2>
      </div>

      <button className="compose-btn" onClick={onCompose}>
        <Plus size={19} />
        Compose Email
      </button>

      <p className="sidebar-heading">MAILBOX</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <p>EMAIL SCHEDULER</p>
        <span>Manage your email campaigns</span>
      </div>
    </aside>
  );
}

export default Sidebar;
