import "../../css/article/header.css";
import HeaderBanner from "../../svg/banner-no-text.svg";

export default function Header() {
  return (
    <section className="site-banner">
      <img
        className="banner-img"
        src={HeaderBanner}
        alt="header-banner"
        aria-hidden="true"
      />
      <p className="banner-slogan">
        نشریه‌ای مستقل برای ساختن فردایی روشن‌تر...
      </p>
    </section>
  );
}
