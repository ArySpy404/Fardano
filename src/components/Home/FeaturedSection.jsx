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
      <div className="forum">
        <h2>
          <HugeiconsIcon icon={Message02Icon} /> انجمن گفت‌وگو
        </h2>

        <p>
          اینجا درباره هر موضوعی که دوست‌دارید صحبت کنید، سوال بپرسید و نظر بدید
        </p>

        <Link to="forum">
          رفتن به انجمن <HugeiconsIcon icon={ArrowLeft02Icon} />
        </Link>

        <div className="popular-topics">
          <Link className="popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
          <Link className="popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
          <Link className="popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
          <Link className="popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
          <Link className="popular-topic">
            <HugeiconsIcon icon={Message} /> {}
          </Link>
        </div>
      </div>

      <div className="recent-articles">
        <img src="" alt="article" />
        <span className="tag">{}</span>

        <div className="article-title">{}</div>

        <p className="article-descreption">{}</p>

        <Link to="article" className="read-article">مطالعه مقاله</Link>
      </div>

      <div className="popular-articles">
        <Square />
        پرطرفدارترین‌ها
        <div className="articles">
          <div className="article">
            <span>1</span>
            <img src="" alt="popular-article" />
            <p className="art-pop-title">{}</p>
          </div>

          <div className="article">
            <span>2</span>
            <img src="" alt="popular-article" />
            <p className="art-pop-title">{}</p>
          </div>

          <div className="article">
            <span>3</span>
            <img src="" alt="popular-article" />
            <p className="art-pop-title">{}</p>
          </div>

          <div className="article">
            <span>4</span>
            <img src="" alt="popular-article" />
            <p className="art-pop-title">{}</p>
          </div>

          <div className="article">
            <span>5</span>
            <img src="" alt="popular-article" />
            <p className="art-pop-title">{}</p>
          </div>
        </div>
      </div>

      <div className="get-notification">
        <h2>در خبرنامه‌ما عضو شوید</h2>
        <p>برای دریافت جدید ترین مطالب ایمیل خود را وارد کنید.</p>

        <HugeiconsIcon icon={Email} />
        <input type="email" />
        <button type="submit">عضویت</button>
      </div>

      <div className="lyrics">
        <div className="popular-lyrics">
          <div className="lyric">
            <img src="" alt="lyric" />
            <p className="lyric-title">{}</p>
            <p className="lyric-timestamp">{}</p>
          </div>

          <div className="lyric">
            <img src="" alt="lyric" />
            <p className="lyric-title">{}</p>
            <p className="lyric-timestamp">{}</p>
          </div>

          <div className="lyric">
            <img src="" alt="lyric" />
            <p className="lyric-title">{}</p>
            <p className="lyric-timestamp">{}</p>
          </div>

          <div className="lyric">
            <img src="" alt="lyric" />
            <p className="lyric-title">{}</p>
            <p className="lyric-timestamp">{}</p>
          </div>

          <div className="lyric">
            <img src="" alt="lyric" />
            <p className="lyric-title">{}</p>
            <p className="lyric-timestamp">{}</p>
          </div>

          <div className="lyric">
            <img src="" alt="lyric" />
            <p className="lyric-title">{}</p>
            <p className="lyric-timestamp">{}</p>
          </div>
        </div>

        <div className="make-lyric">
          <h2>محتوا اضافه‌کنید</h2>

          <p>با کمک هوش‌مصنوعی، محتوای دلخواهتو بساز!</p>

          <Link to="/create-lyric">ساخت محتوای من</Link>
        </div>
      </div>
    </section>
  );
}
