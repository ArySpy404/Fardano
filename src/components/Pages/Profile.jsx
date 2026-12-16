import Footer from "../Home/Footer";
import Navbar from "../Home/Navbar";
import Header from "../Profile/header";
import "../../css/Profile/Profile.css";
import { BookOpen, Heart, History } from "lucide-react";
import { useState } from "react";
import UserHistory from "../Profile/History";
import Articles from "../Profile/Articles";
import Favorites from "../Profile/Favorites";
import Achievements from "../Profile/Achievements";

export default function Profile() {
  const [selectedActivity, setSelectedActivity] = useState("history");
  return (
    <div className="profile">
      <Navbar />
      <Header />
      <div className="profile-activities">
        <button
          className={selectedActivity === "history" ? "active" : ""}
          onClick={() => setSelectedActivity("history")}
        >
          <History />
          <p>فعالیت‌های اخیر</p>
        </button>
        <button
          className={selectedActivity === "articles" ? "active" : ""}
          onClick={() => setSelectedActivity("articles")}
        >
          <BookOpen />
          <p>مقاله‌ها</p>
        </button>
        <button
          className={selectedActivity === "favorites" ? "active" : ""}
          onClick={() => setSelectedActivity("favorites")}
        >
          <Heart />
          <p>علاقه‌مندی‌ها</p>
        </button>
      </div>
      <div className="activity-content">
        {selectedActivity === "history" && (
          <div className="history-layout">
            <UserHistory />
            <Achievements />
          </div>
        )}
        {selectedActivity === "articles" && <Articles />}
        {selectedActivity === "favorites" && <Favorites />}
      </div>
      <Footer />
    </div>
  );
}
