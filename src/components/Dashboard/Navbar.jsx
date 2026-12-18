import "../../css/Dashboard/Navbar.css";
import { Bell, Moon, Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="dashboard-navbar">
      <div className="name-logo">
        <span className="logo"></span>
        <h2>فردانو</h2>
      </div>
      <div className="search">
        <Search />
        <input
          type="text"
          className="dashboard-search"
          placeholder="جستجو در فردانو..."
        />
      </div>

      <div className="dark-notification">
        <button className="set-darkmod">
          <Moon />
        </button>
        <Link to="/notification">
          <Bell />
        </Link>
      </div>
    </nav>
  );
}
