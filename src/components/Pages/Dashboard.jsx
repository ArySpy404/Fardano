import Navbar from "../Dashboard/Navbar";
import Sidebar from "../Dashboard/Sidebar";
import WelcomeBanner from "../Dashboard/WelcomeBanner";
import Stats from "../Dashboard/Stats";
import LastestPosts from "../Dashboard/LastestPosts";
import PopularTopics from "../Dashboard/PopularArticles";
import Events from "../Dashboard/Events";

import "../../css/Dashboard/Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-content">
          <div className="dashboard-welcome">
            <WelcomeBanner />
          </div>

          <Stats />

          <div className="dashboard-sections">
            <div className="dashboard-posts">
              <LastestPosts />
            </div>

            <div className="dashboard-topics">
              <PopularTopics />
            </div>

            <div className="dashboard-events">
              <Events />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
