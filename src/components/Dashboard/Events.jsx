import { Calendar } from "lucide-react";
import "../../css/Dashboard/Events.css";

export default function Events() {
  const eventsMenu = [];

  return (
    <div className="dashboard-events">
      <div className="d-e-title">
        <Calendar />
        <p>رویدادهای پیش‌رو</p>
      </div>

      <div className="d-events">
        {eventsMenu.length > 0 ? (
          eventsMenu.map((event) => (
            <div className="d-event" key={event.id}>
              <div className="event-date">{event.date}</div>
              <p className="event-title">{event.title}</p>
              <p className="event-time">{event.time}</p>
            </div>
          ))
        ) : (
          <div className="events-empty">
            <Calendar />
            <p>در حال حاضر رویدادی برای نمایش وجود ندارد.</p>
          </div>
        )}
      </div>
    </div>
  );
}
