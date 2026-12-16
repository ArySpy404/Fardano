import { ArrowLeft } from "lucide-react";
import HeaderBanner from "../../svg/persian-statue-compressed.webp";
import { Link } from "react-router-dom";
import "../../css/Home/HeroSection.css";

export default function HeroSection() {
  return (
    <div className="hero-section">
      <img src={HeaderBanner} alt="header-banner" />
      <div className="hero-content">
        <h1>مدرسه فقط چیزی نیست که می‌بینیم</h1>
        <p>
          اینجا جاییه برای نوشتن، گوش دادن، خوندن، گفت‌وگو و ساختن آینده ای
          بهتر...
        </p>
        <Link>
          همین حالا عضو شو <ArrowLeft size={19} />
        </Link>
      </div>
    </div>
  );
}
