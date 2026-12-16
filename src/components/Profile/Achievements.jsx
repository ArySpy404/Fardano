import { Hexagon, Trophy } from "lucide-react";
import { useState } from "react";
import "../../css/Profile/Achievements.css";

export default function Achievements() {
  const [achievements, setAchievements] = useState([]);
  return (
    <div className="achievements">
      <div className="achievements-header">
        <Trophy />
        <p>دستاوردها</p>
      </div>
      {achievements.length > 0 ? (
        achievements.map((achievement) => (
          <div className="achievement" key={achievement._id}>
            <div className="achievement-badge">
              <Hexagon />
            </div>
            <h4>{achievement.title}</h4>
            <span>{achievement.subtitle}</span>
          </div>
        ))
      ) : (
        <p> هنوز دستاوردی نداره!{}</p>
      )}
    </div>
  );
}
