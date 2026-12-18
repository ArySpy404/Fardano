import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, Email, Message } from "@hugeicons/core-free-icons";
import { Link } from "react-router-dom";
import { Square } from "lucide-react";
import Message02Icon from "@hugeicons/core-free-icons/Message02Icon";
import "../../css/Home/FeaturedSection.css";

export default function FeaturedSection() {
  return (
    <section className="featured-section">
      {/* FORUM */}
      <div className="featured-forum">
        <h2>
          <HugeiconsIcon icon={Message02Icon} /> انجمن گفت‌وگو
        </h2>

        <p>
          اینجا درباره هر موضوعی که دوست‌دارید صحبت کنید، سوال بپرسید و نظر بدید
        </p>

        <Link to="forum">
          رفتن به انجمن <HugeiconsIcon icon={ArrowLeft02Icon} />
        </Link>

        <div className="featured-popular-topics">
          <Link className="featured-popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
          <Link className="featured-popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
          <Link className="featured-popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
          <Link className="featured-popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
          <Link className="featured-popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
        </div>
      </div>

      <div className="featured-recent-articles">
        <img src="" alt="article" />
        <span className="featured-tag">{}</span>

        <div className="featured-article-title">{}</div>

        <p className="featured-article-description">{}</p>

        <Link to="article" className="featured-read-article">
          مطالعه مقاله
        </Link>
      </div>

      <div className="featured-popular-articles">
        <Square />
        پرطرفدارترین‌ها
        <div className="featured-articles-list">
          <div className="featured-article-item">
            <span>1</span>
            <img src="" alt="popular-article" />
            <p className="featured-popular-title">{}</p>
          </div>

          <div className="featured-article-item">
            <span>2</span>
            <img src="" alt="popular-article" />
            <p className="featured-popular-title">{}</p>
          </div>

          <div className="featured-article-item">
            <span>3</span>
            <img src="" alt="popular-article" />
            <p className="featured-popular-title">{}</p>
          </div>

          <div className="featured-article-item">
            <span>4</span>
            <img src="" alt="popular-article" />
            <p className="featured-popular-title">{}</p>
          </div>

          <div className="featured-article-item">
            <span>5</span>
            <img src="" alt="popular-article" />
            <p className="featured-popular-title">{}</p>
          </div>
        </div>
      </div>

      <div className="featured-newsletter">
        <h2>در خبرنامه‌ما عضو شوید</h2>
        <p>برای دریافت جدید ترین مطالب ایمیل خود را وارد کنید.</p>

        <HugeiconsIcon icon={Email} />
        <input type="email" placeholder="Fardano@gmail.com" />
        <button type="submit">عضویت</button>
      </div>

      <div className="featured-lyrics">
        <div className="featured-popular-lyrics">
          <div className="featured-lyric">
            <img src="" alt="lyric" />
            <p className="featured-lyric-title">{}</p>
            <p className="featured-lyric-timestamp">{}</p>
          </div>

          <div className="featured-lyric">
            <img src="" alt="lyric" />
            <p className="featured-lyric-title">{}</p>
            <p className="featured-lyric-timestamp">{}</p>
          </div>

          <div className="featured-lyric">
            <img src="" alt="lyric" />
            <p className="featured-lyric-title">{}</p>
            <p className="featured-lyric-timestamp">{}</p>
          </div>

          <div className="featured-lyric">
            <img src="" alt="lyric" />
            <p className="featured-lyric-title">{}</p>
            <p className="featured-lyric-timestamp">{}</p>
          </div>

          <div className="featured-lyric">
            <img src="" alt="lyric" />
            <p className="featured-lyric-title">{}</p>
            <p className="featured-lyric-timestamp">{}</p>
          </div>

          <div className="featured-lyric">
            <img src="" alt="lyric" />
            <p className="featured-lyric-title">{}</p>
            <p className="featured-lyric-timestamp">{}</p>
          </div>
        </div>

        <div className="featured-make-lyric">
          <h2>محتوا اضافه‌کنید</h2>

          <p>با کمک هوش‌مصنوعی، محتوای دلخواهتو بساز!</p>

          <Link to="/create-lyric">ساخت محتوای من</Link>
        </div>
      </div>
    </section>
  );
}
