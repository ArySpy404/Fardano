import { Calendar02FreeIcons } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Eye, User } from "lucide-react";

export default function ArticleHeader() {
  return (
    <header className="article-header">
      <div className="article-tag">
        <span className="artc-tag">{}</span>
        </div>
        <div className="artc-title">
          <h2>{}</h2>
        </div>
        <div className="artc-writer">
            <User/>
            <p>نوشته شده توسط: {}</p>
        </div>
        <div className="artc-date">
            <HugeiconsIcon icon={Calendar02FreeIcons}/>
            <p>{}</p>
        </div>
        <div className="artc-view">
            <Eye/>
            <p>{} بازدید</p>
        </div>
    </header>
  );
}
