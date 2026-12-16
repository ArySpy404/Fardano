import { History as HistoryIcon } from "lucide-react";
import { useState } from "react";
import "../../css/Profile/History.css"

export default function History() {
  const [activities, setActivities] = useState([]);
  return (
    <div className="history">
      <div className="history-title">
        <HistoryIcon />
        <p>آخرین فعالیت‌ها</p>
      </div>

      {activities.length > 0 ? (
        activities.map((activity) => (
          <div key={activity._id}>{activity.title}</div>
        ))
      ) : (
        <p>هنوز فعالیتی ثبت نشده است.</p>
      )}
    </div>
  );
}
