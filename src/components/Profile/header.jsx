import { BookOpen, Heart, NotebookPen, Star } from "lucide-react";
import "../../css/Profile/header.css"

export default function Header() {
  return (
    <div className="header">
      <div className="profile-information">
        <div className="user-profile-img">
          <img src="" alt="profile-img" />
        </div>
        <div className="user-information">
          <h1>{}</h1>
          <p className="profile-bio">«{}»</p>
        </div>
      </div>

      <div className="activity-information">
        <button className="about">
          <div className="a-header">
            <NotebookPen />
            <p>درباره‌من</p>
          </div>
          <p>{}</p>
        </button>
        <button className="user-level">
          <div className="a-header">
            <Star />
            <p>سطح کاربری</p>
          </div>
          <p>{}</p>
        </button>
        <button className="user-likes">
          <div className="a-header">
            <Heart />
            <p>علاقه‌مندی‌ها</p>
          </div>
          <p>{}</p>
        </button>
        <button className="user-articles">
          <div className="a-header">
            <BookOpen />
            <p>مقاله‌های منتشر شده</p>
          </div>
          <p>{}</p>
        </button>
      </div>
    </div>
  );
}
