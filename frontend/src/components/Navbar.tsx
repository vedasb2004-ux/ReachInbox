
import { Search, Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div>
        <h2>Mail Dashboard</h2>
        <p>Manage your emails efficiently</p>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search emails..." />
        </div>

        <Bell size={21} className="nav-icon" />

        <div className="profile">
          <UserCircle size={30} />
          <span>My Account</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
