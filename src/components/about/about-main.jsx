import { Lightbulb, Megaphone, MessagesCircle, Quote } from "lucide-react";
import "../../css/about/about-main.css";
import aboutFooterBanner from "../../svg/Ancient Ruins and Inscribed Stone Tablet.png";

export default function AboutMain() {
  return (
    <div className="about-main">
      <div className="a-m-border">
        <h3>ما چه می‌کنیم؟</h3>
      </div>
      <p>
        فردانو یه نشریه مستقل دانش‌آموزی است که با هدف ایجاد فضایی برای
        اندیشه‌ورزی، نوشتن، گفت‌وگو و بیان خلاقانه ایده‌ها در کنار شماست.
      </p>

      <div className="a-m-items">
        <div className="a-m-item">
          <div className="a-m-i-icon">
            <Lightbulb />
          </div>
          <div className="a-m-i-title">
            <p>اندیشه آزاد</p>
          </div>
          <div className="a-m-i-description">
            <p>
              اینجا جایی‌است برای طرح پرسش‌های بزرگ، اندیشیدن بی‌مرز و کشف
              دیدگاه‌های تازه
            </p>
          </div>
        </div>
        <div className="a-m-item">
          <div className="a-m-i-icon">
            <MessagesCircle />
          </div>
          <div className="a-m-i-title">
            <p>گفت‌وگوی سازنده</p>
          </div>
          <div className="a-m-i-description">
            <p>
              فردانو بستری است برای گفت‌وگو، تبادل نظر و ساختن یک جامعه فکری
              پویا باهم.
            </p>
          </div>
        </div>
        <div className="a-m-item">
          <div className="a-m-i-icon">
            <Megaphone />
          </div>
          <div className="a-m-i-title">
            <p>صدای دانش‌آموزها</p>
          </div>
          <div className="a-m-i-description">
            <p>
              ما صدای شما هستیم؛ برای شنیدن ایده‌ها تجربه‌ها دغدغه‌های
              دانش‌آموزان سراسر کشور.
            </p>
          </div>
        </div>

        <div className="hope-text">
          <span>
            <Quote />
          </span>
          <p>هر پرسش، می‌تواند آغاز یک مسیر تازه باشد.</p>
        </div>

        <div className="F-our-perspective">
          <div className="f-o-p-border">
            <p>فردانو از نگاه ما</p>
          </div>
          <p>
            فردانو بیش از یک نشریه است؛ یک جامعه‌فکری یک همراه در مسیر یادگیری و
            رشد. <br />
            ما باور داریم که با پرسش کردن، نوشتن و به‌اشتراک گذاشتن، می‌توان
            دنیایی بهتر ساخت.
          </p>
          <img src={aboutFooterBanner} alt="about-banner" />
        </div>
      </div>
    </div>
  );
}
