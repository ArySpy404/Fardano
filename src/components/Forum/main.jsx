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

export default function Main() {
  return (
    <main className="forum-main">
      {/* Header */}
      <div className="main-header">
        <button className="create-topic">+ ایجاد تاپیک جدید</button>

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

      {/* Main Layout */}
      <div className="forum-layout">
        {/* Topics */}
        <section className="topics">
          <div className="topics-header">
            <p>تاپیک</p>
            <p>پاسخ‌ها</p>
            <p>بازدیدها</p>
            <p>آخرین‌پاسخ</p>
          </div>

          {/* Topic */}
          <div className="topic">
            <div className="topic-title">
              <img src="" alt="topic-builder-profile-image" />
              <Link to="/topic"></Link>
              <p className="t-title">{}</p>
              <span className="filter">{}</span>
            </div>

            <div className="answers">
              <p>{}</p>
            </div>

            <div className="views">
              <p>{}</p>
            </div>

            <div className="last-comment">
              <p className="user-name">{}</p>
              <div className="comment-date">{}</div>
              <img src="" alt="user-profile-image" />
            </div>
          </div>

          <div className="topic">
            <div className="topic-title">
              <img src="" alt="topic-builder-profile-image" />
              <Link to="/topic"></Link>
              <p className="t-title">{}</p>
              <span className="filter">{}</span>
            </div>

            <div className="answers">
              <p>{}</p>
            </div>

            <div className="views">
              <p>{}</p>
            </div>

            <div className="last-comment">
              <p className="user-name">{}</p>
              <div className="comment-date">{}</div>
              <img src="" alt="user-profile-image" />
            </div>
          </div>

          <div className="topic">
            <div className="topic-title">
              <img src="" alt="topic-builder-profile-image" />
              <Link to="/topic"></Link>
              <p className="t-title">{}</p>
              <span className="filter">{}</span>
            </div>

            <div className="answers">
              <p>{}</p>
            </div>

            <div className="views">
              <p>{}</p>
            </div>

            <div className="last-comment">
              <p className="user-name">{}</p>
              <div className="comment-date">{}</div>
              <img src="" alt="user-profile-image" />
            </div>
          </div>

          <div className="topic">
            <div className="topic-title">
              <img src="" alt="topic-builder-profile-image" />
              <Link to="/topic"></Link>
              <p className="t-title">{}</p>
              <span className="filter">{}</span>
            </div>

            <div className="answers">
              <p>{}</p>
            </div>

            <div className="views">
              <p>{}</p>
            </div>

            <div className="last-comment">
              <p className="user-name">{}</p>
              <div className="comment-date">{}</div>
              <img src="" alt="user-profile-image" />
            </div>
          </div>

          <div className="topic">
            <div className="topic-title">
              <img src="" alt="topic-builder-profile-image" />
              <Link to="/topic"></Link>
              <p className="t-title">{}</p>
              <span className="filter">{}</span>
            </div>

            <div className="answers">
              <p>{}</p>
            </div>

            <div className="views">
              <p>{}</p>
            </div>

            <div className="last-comment">
              <p className="user-name">{}</p>
              <div className="comment-date">{}</div>
              <img src="" alt="user-profile-image" />
            </div>
          </div>

          <div className="topic">
            <div className="topic-title">
              <img src="" alt="topic-builder-profile-image" />
              <Link to="/topic"></Link>
              <p className="t-title">{}</p>
              <span className="filter">{}</span>
            </div>

            <div className="answers">
              <p>{}</p>
            </div>

            <div className="views">
              <p>{}</p>
            </div>

            <div className="last-comment">
              <p className="user-name">{}</p>
              <div className="comment-date">{}</div>
              <img src="" alt="user-profile-image" />
            </div>
          </div>

          {/* Pagination */}
          <div className="topic-pages">
            <button className="page-num">1</button>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="sidebar">
          {/* Popular Topics */}
          <div className="poular-topics">
            <p>🔥 محبوب ترین تاپیک‌ها</p>

            <div className="poular-topic">
              <span className="topic-num">1</span>
              <Link to="/topic">{}</Link>
              <p className="view">{}</p>
            </div>

            <div className="poular-topic">
              <span className="topic-num">2</span>
              <Link to="/topic">{}</Link>
              <p className="view">{}</p>
            </div>

            <div className="poular-topic">
              <span className="topic-num">3</span>
              <Link to="/topic">{}</Link>
              <p className="view">{}</p>
            </div>

            <div className="poular-topic">
              <span className="topic-num">4</span>
              <Link to="/topic">{}</Link>
              <p className="view">{}</p>
            </div>

            <div className="poular-topic">
              <span className="topic-num">5</span>
              <Link to="/topic">{}</Link>
              <p className="view">{}</p>
            </div>
          </div>

          {/* Categories */}
          <div className="filters">
            <p>دسته بندی‌ها</p>

            <div className="filter">
              <span className="filter">
                <MessagesCircleIcon />
                <p>عمومی</p>
              </span>

              <span className="filter">
                <HugeiconsIcon icon={Atom} />
                <p>علم و تکنولوژی</p>
              </span>

              <span className="filter">
                <HugeiconsIcon icon={GraduationScrollIcon} />
                <p>آموزش و تحصیل</p>
              </span>

              <span className="filter">
                <HugeiconsIcon icon={PaintBoardIcon} />
                <p>هنر و فرهنگ</p>
              </span>

              <span className="filter">
                <HugeiconsIcon icon={GameController03Icon} />
                <p>سرگرمی و بازی</p>
              </span>

              <span className="filter">
                <HugeiconsIcon icon={Dumbbell01FreeIcons} />
                <p>ورزش</p>
              </span>

              <span className="filter">
                <HugeiconsIcon icon={Coffee01Icon} />
                <p>سبک‌زندگی</p>
              </span>

              <span className="filter">
                <HugeiconsIcon icon={ClapperboardIcon} />
                <p>فیلم و سینما</p>
              </span>
            </div>
          </div>

          {/* Newsletter */}
          <div className="get-notification">
            <HugeiconsIcon icon={NewspaperIcon} />

            <h2>در جریان تازه ترین خبرها باش</h2>

            <p>با عضویت خبرنامه از جدیدترین تاپیک‌ها تاپیک‌ها باخبر شوید.</p>

            <input type="email" placeholder="ایمیل شما..." />

            <button type="submit">عضویت</button>
          </div>
        </aside>
      </div>
    </main>
  );
}
