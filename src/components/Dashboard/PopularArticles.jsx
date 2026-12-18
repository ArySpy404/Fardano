import { Fire } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "../../css/Dashboard/PopularArticles.css";

export default function PopularArticles() {
  return (
    <section className="dashboard-popular">
      <div className="dashboard-popular-header">
        <HugeiconsIcon icon={Fire} />
        <p>موضوعات محبوب</p>
      </div>

      <div className="dashboard-popular-list">
        {[1, 2, 3, 4, 5].map((item) => (
          <article className="dashboard-popular-item" key={item}>
            <img src="" alt="تصویر مقاله" className="dashboard-popular-image" />

            <div className="dashboard-popular-info">
              <p className="dashboard-popular-name">{}</p>

              <p className="dashboard-popular-views">{} بازدید</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
