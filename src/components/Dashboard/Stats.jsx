import { FileText, MessageCircleMore, Tag, Users } from "lucide-react";
import "../../css/Dashboard/Stats.css";

export default function Stats() {
  return (
    <div className="dashboard-stats">
      <div className="dashboard-stat">
        <div className="d-s-content">
          <h2>{}</h2>
          <p>پاسخ در انجمن</p>
        </div>
        <div className="d-s-icon">
          <MessageCircleMore />
        </div>
      </div>
      <div className="dashboard-stat">
        <div className="d-s-content">
          <h2>{}</h2>
          <p>مقاله</p>
        </div>
        <div className="d-s-icon">
          <FileText />
        </div>
      </div>
      <div className="dashboard-stat">
        <div className="d-s-content">
          <h2>{}</h2>
          <p>تاپیک</p>
        </div>
        <div className="d-s-icon">
          <Tag />
        </div>
      </div>
      <div className="dashboard-stat">
        <div className="d-s-content">
          <h2>{}</h2>
          <p>لیریک</p>
        </div>
        <div className="d-s-icon">
          <Users />
        </div>
      </div>
    </div>
  );
}
