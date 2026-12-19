import {
  FileText,
  Home,
  LogOut,
  MessageSquareMore,
  Music,
  Settings,
  Tags,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "../../css/Dashboard/Sidebar.css";
import Farvahar from "../../svg/faravahar_traced.svg";

export default function Sidebar() {
  const isOnline = false;
  const sidebarmenu = [
    {
      title: "داشبورد",
      path: "/dashboard",
      icon: Home,
    },
    {
      title: "انجمن گفت‌وگو",
      path: "/forum",
      icon: MessageSquareMore,
    },
    {
      title: "مقالات من",
      path: "/my-articles",
      icon: FileText,
    },
    {
      title: "تاپیک‌های من",
      path: "/my-topics",
      icon: Tags,
    },
    {
      title: "لیریک‌های من",
      path: "/my-lyrics",
      icon: Music,
    },
    {
      title: "تنظیمات",
      path: "/settings",
      icon: Settings,
    },
    {
      title: "خروج",
      path: "/",
      icon: LogOut,
    },
  ];
  return (
    <aside className="dashboard-sidebar">
      <div className="user-profile">
        <img src="" alt="profile-image" className="img-profile-img" />
        <div
          className={`online-ofline ${isOnline ? "online" : "offline"}`}
        ></div>
        <p className="username">{}</p>
      </div>

      {sidebarmenu.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path}
            className={({ isActive }) =>
              `dashboard-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={22} strokeWidth={2} />
            <span>{item.title}</span>
          </NavLink>
        );
      })}

      <img src={Farvahar} alt="farohar" className="sidebar-footer-img" />
    </aside>
  );
}
