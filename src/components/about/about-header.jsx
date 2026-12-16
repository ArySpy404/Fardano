import "../../css/about/about-header.css";
import AboutBanner from "../../svg/image (3).svg";

export default function AboutHeader() {
  return (
    <div className="about-header">
      <img src={AboutBanner} alt="about-banner" />

      <div className="a-h-content">
        <div className="a-h-c-border">
          <p>از دل دانش‌آموزها، برای اندیشه‌ها</p>
        </div>
        <h1>درباره فردانو</h1>
        <p>جایی برای پرسیدن، نوشتن و شنیدن صداهای تازه</p>
      </div>
    </div>
  );
}
