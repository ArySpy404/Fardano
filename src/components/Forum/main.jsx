import { useState } from "react";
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
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  LayoutGrid,
  MessageCircle,
  MessagesCircleIcon,
  Pin,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../css/Forum/main.css";

/* ---------- ثابت‌ها (فقط ساختار UI، نه دیتا) ---------- */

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

const filters = [
  { key: "all", label: "همه تاپیک‌ها" },
  { key: "popular", label: "پربازدیدترین" },
  { key: "latest", label: "جدیدترین" },
  { key: "answered", label: "پاسخ‌داده‌شده" },
  { key: "mine", label: "نظرات من" },
];

/* ---------- ابزارها ---------- */

const faNumber = (n) =>
  Number(n).toLocaleString("fa-IR", { useGrouping: false });

// 12800 -> ۱۲٫۸k   |   950 -> ۹۵۰
function formatCount(n) {
  if (n === undefined || n === null) return "";
  if (n >= 1000) return `${faNumber(Math.round(n / 100) / 10)}k`;
  return faNumber(n);
}

/* ---------- کامپوننت‌های کوچک ---------- */

function Avatar({ src, alt }) {
  if (!src) return <span className="avatar-fallback" aria-hidden="true" />;
  return <img src={src} alt={alt} />;
}

/*
  شکل دیتای هر تاپیک:
  {
    id, title, excerpt, category, authorAvatar, pinned,
    answers, views,
    lastReply: { userId, userName, avatar, date }
  }
*/
function TopicItem({ topic }) {
  const {
    id,
    title,
    excerpt,
    category,
    authorAvatar,
    pinned,
    answers,
    views,
    lastReply,
  } = topic;

  return (
    <article className="topic">
      <div className="topic-title">
        <Link to="/profile" className="topic-author-avatar">
          <Avatar src={authorAvatar} alt="تصویر سازنده تاپیک" />
        </Link>

        <div className="topic-text">
          <div className="topic-name-row">
            <Link to={`/forum/topic/${id}`} className="topic-name">
              {title}
            </Link>
            {pinned && <Pin className="topic-pin" aria-label="سنجاق‌شده" />}
          </div>

          {excerpt && <p className="t-title">{excerpt}</p>}
          {category && <span className="topic-tag">{category}</span>}
        </div>
      </div>

      <div className="answers">
        <p>{formatCount(answers)}</p>
      </div>

      <div className="views">
        <p>{formatCount(views)}</p>
      </div>

      <div className="last-comment">
        {lastReply && (
          <>
            <div className="last-comment-info">
              <Link to="/profile" className="user-name">
                {lastReply.userName}
              </Link>
              <div className="comment-date">{lastReply.date}</div>
            </div>

            <Link to="/profile" className="last-comment-avatar">
              <Avatar src={lastReply.avatar} alt="تصویر کاربر" />
            </Link>
          </>
        )}
      </div>
    </article>
  );
}

// { id, title, views }
function PopularTopic({ number, topic }) {
  return (
    <div className="popular-topic">
      <span className="topic-num">{faNumber(number)}</span>
      <Link to={`/forum/topic/${topic.id}`}>{topic.title}</Link>
      <p className="view">
        <MessageCircle aria-hidden="true" />
        <span>{formatCount(topic.views)} بازدید</span>
      </p>
    </div>
  );
}

function Pagination({ page, totalPages, onPageChange }) {
  if (!totalPages) return null;

  const go = (p) => {
    if (p >= 1 && p <= totalPages && onPageChange) onPageChange(p);
  };

  return (
    <div className="topic-pages">
      <span className="page-spacer" aria-hidden="true" />

      <nav className="page-buttons" aria-label="صفحه‌بندی">
        <button
          type="button"
          className="page-num"
          onClick={() => go(page - 1)}
          disabled={page <= 1}
          aria-label="صفحه قبل"
        >
          <ChevronRight />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            type="button"
            className={`page-num ${p === page ? "active" : ""}`}
            onClick={() => go(p)}
            aria-current={p === page ? "page" : undefined}
          >
            {faNumber(p)}
          </button>
        ))}

        <button
          type="button"
          className="page-num"
          onClick={() => go(page + 1)}
          disabled={page >= totalPages}
          aria-label="صفحه بعد"
        >
          <ChevronLeft />
        </button>
      </nav>

      <span className="page-info">
        صفحه {faNumber(page)} از {faNumber(totalPages)}
      </span>
    </div>
  );
}

/* ---------- صفحه اصلی انجمن ---------- */

export default function Main({
  topics = [],
  popularTopics = [],
  categoryCounts = {}, // { "عمومی": 12, ... } اختیاری
  page = 1,
  totalPages = 0,
  onPageChange,
  onSearchChange,
  onFilterChange,
  onSubscribe,
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [email, setEmail] = useState("");

  const handleFilter = (key) => {
    setActiveFilter(key);
    if (onFilterChange) onFilterChange(key);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (onSubscribe) onSubscribe(email);
  };

  return (
    <main className="forum-main">
      <div className="forum-layout">
        <div className="forum-content">
          <div className="main-header">
            <Link to="/forum/create" className="create-topic">
              + ایجاد تاپیک جدید
            </Link>

            <div className="search">
              <HugeiconsIcon icon={Search01Icon} />
              <input
                type="text"
                placeholder="جستجو در انجمن..."
                aria-label="جستجو در انجمن"
                onChange={(e) =>
                  onSearchChange && onSearchChange(e.target.value)
                }
              />
            </div>

            <div className="forum-filters">
              {filters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`filter-btn ${
                    activeFilter === f.key ? "active" : ""
                  }`}
                  onClick={() => handleFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <section className="topics">
            <div className="topics-header">
              <p>تاپیک</p>
              <p>پاسخ‌ها</p>
              <p>بازدیدها</p>
              <p>آخرین پاسخ</p>
            </div>

            {topics.length === 0 ? (
              <div className="topics-empty">
                <MessagesCircleIcon aria-hidden="true" />
                <p>هنوز تاپیکی ثبت نشده</p>
                <Link to="/forum/create">اولین تاپیک را بساز</Link>
              </div>
            ) : (
              topics.map((topic) => <TopicItem key={topic.id} topic={topic} />)
            )}

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={onPageChange}
            />
          </section>
        </div>

        <aside className="sidebar">
          <section className="popular-topics">
            <h2 className="side-title">
              <Flame aria-hidden="true" />
              محبوب‌ترین تاپیک‌ها
            </h2>

            <div className="popular-list">
              {popularTopics.length === 0 ? (
                <p className="side-empty">هنوز تاپیکی ثبت نشده</p>
              ) : (
                popularTopics
                  .slice(0, 5)
                  .map((topic, i) => (
                    <PopularTopic key={topic.id} number={i + 1} topic={topic} />
                  ))
              )}
            </div>
          </section>

          <section className="categories">
            <h2 className="side-title light">
              <LayoutGrid aria-hidden="true" />
              دسته‌بندی‌ها
            </h2>

            <ul className="category-list">
              {categories.map((category) => (
                <li className="category-item" key={category.name}>
                  <span className="category-label">
                    {category.icon ? (
                      <HugeiconsIcon icon={category.icon} />
                    ) : (
                      <MessagesCircleIcon />
                    )}
                    <span>{category.name}</span>
                  </span>

                  {categoryCounts[category.name] !== undefined && (
                    <span className="category-count">
                      {faNumber(categoryCounts[category.name])}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <form className="get-notification" onSubmit={handleSubscribe}>
            <HugeiconsIcon icon={NewspaperIcon} />

            <div className="notification-text">
              <h2>در جریان تازه‌ترین بحث‌ها باش!</h2>
              <p>با عضویت در خبرنامه از جدیدترین تاپیک‌ها باخبر شوید.</p>
            </div>

            <input
              type="email"
              placeholder="ایمیل شما..."
              aria-label="ایمیل"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">عضویت</button>
          </form>
        </aside>
      </div>
    </main>
  );
}
