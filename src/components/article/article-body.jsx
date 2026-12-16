import { useState } from "react";

import {
  Calendar02Icon,
  Email,
  HeartIcon,
  Atom,
  ClapperboardIcon,
  Coffee01Icon,
  Dumbbell01FreeIcons,
  GameController03Icon,
  GraduationScrollIcon,
  PaintBoardIcon,
} from "@hugeicons/core-free-icons";

import { HugeiconsIcon } from "@hugeicons/react";

import { Copy, Eye, MessageCircle, Send, Share, User } from "lucide-react";

import "../../css/article/article-body.css";

export default function ArticleHeader() {
  const [isLiked, setIsLiked] = useState(false);
  const [actionMessage, setActionMessage] = useState("");
  const [email, setEmail] = useState("");
  const [likeCount, setLikeCount] = useState(0);

  function HandleLike() {
    setIsLiked((prev) => !prev);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
  }

  async function HandleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setActionMessage("لینک مقاله کپی شد!");
    } catch (err) {
      console.error("Copy Error:", err);
      setActionMessage("کپی لینک انجام نشد");
    }
  }

  async function HandleShare() {
    const shareData = {
      title: document.title,
      text: "این مقاله رو بخون!",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setActionMessage("لینک مقاله برای اشتراک‌گذاری کپی شد!");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Share Error:", err);
        setActionMessage("اشتراک‌گذاری انجام نشد");
      }
    }
  }

  function HandleNewsletter(e) {
    e.preventDefault();

    if (!email.trim()) {
      setActionMessage("لطفاً ایمیل خود را وارد کنید");
      return;
    }

    setActionMessage(
      "برای ثبت ایمیل، ابتدا باید API خبرنامه به بک‌اند متصل شود.",
    );
  }

  return (
    <header className="article-header">
      <div className="article-main">
        <img className="artc-cover" src="" alt="article-banner" />

        <div className="article-tag">
          <span className="artc-tag">{}</span>
        </div>

        <div className="artc-title">
          <h2>{}</h2>
        </div>

        <div className="artc-meta">
          <div className="artc-writer">
            <User />
            <p>نوشته شده توسط: {}</p>
          </div>

          <div className="artc-date">
            <HugeiconsIcon icon={Calendar02Icon} />
            <p>{}</p>
          </div>

          <div className="artc-view">
            <Eye />
            <p>{} بازدید</p>
          </div>
        </div>

        <div className="artc-actions">
          <button
            type="button"
            className={`artc-link ${isLiked ? "is-liked" : ""}`}
            onClick={HandleLike}
            aria-label="پسندیدن مقاله"
            aria-pressed={isLiked}
          >
            <HugeiconsIcon icon={HeartIcon} />
            <span>{likeCount}</span>
          </button>

          <button type="button" className="artc-link" onClick={HandleCopyLink}>
            <Copy />
            <span>کپی لینک</span>
          </button>

          <button type="button" className="artc-link" onClick={HandleShare}>
            <Share />
            <span>اشتراک‌گذاری</span>
          </button>
        </div>

        <div className="article-text">{}</div>
      </div>

      <aside className="article-aside">
        <div className="related-articles">
          <h2>مطالب مرتبط</h2>

          <div className="articles">
            {[0, 1, 2, 3, 4].map((i) => (
              <div className="topic" key={i}>
                <img src="" alt="related-topic" />
                <p className="topic-title">{}</p>
                <p>{}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="artc-notification">
          <span>
            <Send size={22} strokeWidth={1.8} />
          </span>

          <h2>در جریان تازه‌ترین مطالب بمانید!</h2>

          <p>با عضویت در خبرنامه، جدیدترین مقالات را دریافت کنید.</p>

          <form className="email" onSubmit={HandleNewsletter}>
            <HugeiconsIcon icon={Email} />

            <input
              type="email"
              placeholder="ایمیل شما..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" className="submit">
              عضویت
            </button>
          </form>
        </div>

        <div className="filters">
          <p>دسته‌بندی‌ها</p>

          <div className="filter-list">
            <span className="artc-filter">
              <MessageCircle />
              <p>عمومی</p>
            </span>

            <span className="artc-filter">
              <HugeiconsIcon icon={Atom} />
              <p>علم و تکنولوژی</p>
            </span>

            <span className="artc-filter">
              <HugeiconsIcon icon={GraduationScrollIcon} />
              <p>آموزش و تحصیل</p>
            </span>

            <span className="artc-filter">
              <HugeiconsIcon icon={PaintBoardIcon} />
              <p>هنر و فرهنگ</p>
            </span>

            <span className="artc-filter">
              <HugeiconsIcon icon={GameController03Icon} />
              <p>سرگرمی و بازی</p>
            </span>

            <span className="artc-filter">
              <HugeiconsIcon icon={Dumbbell01FreeIcons} />
              <p>ورزش</p>
            </span>

            <span className="artc-filter">
              <HugeiconsIcon icon={Coffee01Icon} />
              <p>سبک‌زندگی</p>
            </span>

            <span className="artc-filter">
              <HugeiconsIcon icon={ClapperboardIcon} />
              <p>فیلم و سینما</p>
            </span>
          </div>
        </div>
      </aside>
    </header>
  );
}
