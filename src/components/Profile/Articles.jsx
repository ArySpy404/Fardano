import { BookOpen } from "lucide-react";
import { useState } from "react";
import "../../css/Profile/Articles.css"

export default function Articles() {
  const [articles, setArticles] = useState([]);
  return (
    <div className="articles">
      <div className="article-title">
        <BookOpen/>
        <p>مقاله‌ی نوشته شده</p>
      </div>
      {articles.length > 0 ? (
        articles.map((article) => <div key={article._id}>{article.title}</div>)
      ) : (
        <p>هنوز مقاله‌ای نوشته نشده است!</p>
      )}
    </div>
  );
}
