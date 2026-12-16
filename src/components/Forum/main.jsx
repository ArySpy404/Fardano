import {
  Atom,
  ClapperboardIcon,
  Coffee01Icon,
  Dumbbell01FreeIcons,
  GameController03Icon,
  GraduationScrollIcon,
  NewspaperIcon,
  PaintBoardIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";

import { HugeiconsIcon } from "@hugeicons/react";
import { MessagesCircleIcon } from "lucide-react";
import { Link } from "react-router-dom";
import "../../css/Forum/main.css";

const categories = [
  { name: "عمومی", icon: null },
  { name: "علم و تکنولوژی", icon: Atom },
  { name: "آموزش و تحصیل", icon: GraduationScrollIcon },
  { name: "هنر و فرهنگ", icon: PaintBoardIcon },
  { name: "سرگرمی و بازی", icon: GameController03Icon },
  { name: "ورزش", icon: Dumbbell01FreeIcons },
  { name: "سبک‌زندگی", icon: Coffee01Icon },
  { name: "فیلم و سینما", icon: ClapperboardIcon },
];

function TopicItem() {
  return (
    <div className="topic">
      <div className="topic-title">
        <Link to="/profile" className="topic-author-avatar">
          <img src="" alt="topic-builder-profile-image" />
        </Link>

        <div>
          <Link to="/forum/topic" className="topic-name">
            {"میو"}
          </Link>

          <p className="t-title">{}</p>
          <span className="filter">{}</span>
        </div>
      </div>

      <div className="answers">
        <p>{}</p>
      </div>

      <div className="views">
        <p>{}</p>
      </div>

      <div className="last-comment">
        <Link to="/profile" className="user-name">
          {}
        </Link>

        <div className="comment-date">{}</div>

        <Link to="/profile" className="last-comment-avatar">
          <img src="" alt="user-profile-image" />
        </Link>
      </div>
    </div>
  );
}

function PopularTopic({ number }) {
  return (
    <div className="poular-topic">
      <span className="topic-num">{number}</span>
      <Link to="/forum/topic">{}</Link>
      <p className="view">{}</p>
    </div>
  );
}

export default function Main() {
  return (
    <main className="forum-main">
      <div className="main-header">
        <Link to="/forum/create" className="create-topic">
          + ایجاد تاپیک جدید
        </Link>

        <div className="search">
          <HugeiconsIcon icon={Search01Icon} />
          <input type="text" placeholder="جستجو در انجمن..." />
        </div>

        <div className="forum-filters">
          <button className="filter-btn active">همه تاپیک‌ها</button>
          <button className="filter-btn">پربازدیدترین</button>
          <button className="filter-btn">جدیدترین</button>
          <button className="filter-btn">پاسخ‌داده‌شده</button>
          <button className="filter-btn">نظرات من</button>
        </div>
      </div>

      <div className="forum-layout">
        <section className="topics">
          <div className="topics-header">
            <p>تاپیک</p>
            <p>پاسخ‌ها</p>
            <p>بازدیدها</p>
            <p>آخرین‌پاسخ</p>
          </div>

          <TopicItem />
          <TopicItem />
          <TopicItem />
          <TopicItem />
          <TopicItem />
          <TopicItem />

          <div className="topic-pages">
            <button className="page-num">1</button>
          </div>
        </section>

        <aside className="sidebar">
          <div className="poular-topics">
            <p>🔥 محبوب‌ترین تاپیک‌ها</p>

            {[1, 2, 3, 4, 5].map((number) => (
              <PopularTopic key={number} number={number} />
            ))}
          </div>

          <div className="filters">
            <p>دسته‌بندی‌ها</p>

            <div className="filter">
              {categories.map((category) => (
                <span className="filter" key={category.name}>
                  {category.icon ? (
                    <HugeiconsIcon icon={category.icon} />
                  ) : (
                    <MessagesCircleIcon />
                  )}

                  <p>{category.name}</p>
                </span>
              ))}
            </div>
          </div>

          <div className="get-notification">
            <HugeiconsIcon icon={NewspaperIcon} />

            <h2>در جریان تازه‌ترین خبرها باش</h2>

            <p>با عضویت در خبرنامه از جدیدترین تاپیک‌ها باخبر شوید.</p>

            <input type="email" placeholder="ایمیل شما..." />

            <button type="button">عضویت</button>
          </div>
        </aside>
      </div>
    </main>
  );
}
