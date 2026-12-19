import { useState, useMemo } from "react";
import {
  Search,
  Eye,
  Pencil,
  FileText,
  CalendarDays,
  MoreVertical,
  Telescope,
  BookOpen,
  Cpu,
  Landmark,
} from "lucide-react";
import "../../../css/Dashboard/article-page/a-p-main.css";

import heroImg from "../../../svg/hero.jpg";

const CATEGORY_ICONS = {
  "علم و دانش": Telescope,
  "فرهنگ و هنر": BookOpen,
  "فناوری و تکنولوژی": Cpu,
  "تاریخ و معماری": Landmark,
};

const FILTERS = [
  { key: "all", label: "همه" },
  { key: "published", label: "منتشرشده" },
  { key: "draft", label: "پیش‌نویس" },
];

const STATUS_LABEL = { published: "منتشرشده", draft: "پیش‌نویس" };

const fa = (n) => n.toLocaleString("fa-IR");

const formatViews = (n) =>
  n >= 1000 ? `${(n / 1000).toLocaleString("fa-IR")}K` : fa(n);

function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="stat-card">
      <Icon className="stat-card__icon" size={40} strokeWidth={1.4} />
      <div className="stat-card__text">
        <span className="stat-card__value">{fa(value)}</span>
        <span className="stat-card__label">{label}</span>
      </div>
    </div>
  );
}

function ArticleCard({ article }) {
  const { title, category, excerpt, image, status, date, views } = article;
  const CatIcon = CATEGORY_ICONS[category] ?? FileText;

  return (
    <article className="article-card">
      <img className="article-card__image" src={image} alt="" />

      <div className="article-card__body">
        <h3 className="article-card__title">{title}</h3>
        <span className="chip">
          <CatIcon size={16} />
          {category}
        </span>
        <p className="article-card__excerpt">{excerpt}</p>
      </div>

      <footer className="article-card__footer">
        <span className={`badge badge--${status}`}>{STATUS_LABEL[status]}</span>

        <div className="article-card__meta">
          <span className="meta-item">
            <CalendarDays size={16} />
            {date}
          </span>
          <span className="meta-divider" />
          <span className="meta-item">
            <Eye size={16} />
            {formatViews(views)} بازدید
          </span>
        </div>

        <div className="article-card__actions">
          <button className="icon-btn" aria-label="ویرایش">
            <Pencil size={18} />
          </button>
          <button className="icon-btn" aria-label="گزینه‌های بیشتر">
            <MoreVertical size={18} />
          </button>
        </div>
      </footer>
    </article>
  );
}

// articles: [{ id, title, category, excerpt, image, status: "published" | "draft", date, views }]
export default function ArticlesPage({ articles = [] }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const stats = useMemo(
    () => ({
      total: articles.length,
      published: articles.filter((a) => a.status === "published").length,
      draft: articles.filter((a) => a.status === "draft").length,
    }),
    [articles],
  );

  const visible = useMemo(
    () =>
      articles.filter(
        (a) =>
          (filter === "all" || a.status === filter) &&
          a.title.includes(query.trim()),
      ),
    [articles, filter, query],
  );

  return (
    <div className="articles-page" dir="rtl">
      <header className="hero" style={{ "--hero-image": `url(${heroImg})` }}>
        <div className="hero__text">
          <h1 className="hero__title">مقالات من</h1>
          <p className="hero__subtitle">
            نوشته‌هایت را مدیریت و با دیگران به اشتراک بگذار.
          </p>
        </div>
      </header>

      <main className="main">
        <section className="stats" aria-label="آمار مقالات">
          <StatCard icon={FileText} value={stats.total} label="کل مقالات" />
          <StatCard icon={Eye} value={stats.published} label="منتشرشده" />
          <StatCard icon={Pencil} value={stats.draft} label="پیش‌نویس" />
        </section>

        <section className="toolbar">
          <div className="filters" role="tablist">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={filter === f.key}
                className={`filter-btn ${filter === f.key ? "is-active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <label className="search">
            <Search size={20} />
            <input
              type="search"
              placeholder="جستجوی مقالات…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </section>

        <section className="grid">
          {visible.length ? (
            visible.map((a) => <ArticleCard key={a.id} article={a} />)
          ) : (
            <p className="empty">
              {articles.length
                ? "مقاله‌ای پیدا نشد."
                : "هنوز مقاله‌ای ننوشته‌ای."}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
