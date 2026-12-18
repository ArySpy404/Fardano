import { FileText } from "lucide-react";
import "../../css/Dashboard/LastestPosts.css";

export default function LastestPosts() {
  return (
    <div className="lastest-posts">
      <div className="l-p-title">
        <FileText />
        <p>آخرین پست‌ها</p>
      </div>
      <div className="l-posts">
        <div className="l-post">
          <img src="" alt="user-profile" className="l-post-img" />
          <p className="post-topic-title">{}</p>
          <p className="part-of-post">{}</p>
          <p className="sent-time">{}</p>
          <p className="post-writer">توسط {}</p>
        </div>
        <div className="l-post">
          <img src="" alt="user-profile" className="l-post-img" />
          <p className="post-topic-title">{}</p>
          <p className="part-of-post">{}</p>
          <p className="sent-time">{}</p>
          <p className="post-writer">توسط {}</p>
        </div>
        <div className="l-post">
          <img src="" alt="user-profile" className="l-post-img" />
          <p className="post-topic-title">{}</p>
          <p className="part-of-post">{}</p>
          <p className="sent-time">{}</p>
          <p className="post-writer">توسط {}</p>
        </div>
        <div className="l-post">
          <img src="" alt="user-profile" className="l-post-img" />
          <p className="post-topic-title">{}</p>
          <p className="part-of-post">{}</p>
          <p className="sent-time">{}</p>
          <p className="post-writer">توسط {}</p>
        </div>
        <div className="l-post">
          <img src="" alt="user-profile" className="l-post-img" />
          <p className="post-topic-title">{}</p>
          <p className="part-of-post">{}</p>
          <p className="sent-time">{}</p>
          <p className="post-writer">توسط {}</p>
        </div>
      </div>
    </div>
  );
}
