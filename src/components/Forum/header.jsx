import Class from "../../svg/banner-photo-hq.svg";
import HeaderHome from "../../svg/building-gray.svg";
import "../../css/Forum/header.css";

export default function Header() {
  return (
    <header className="forum-header">
      <img src={HeaderHome} alt="Header-banner" />
      <div className="interlocution">
        <h1>تبادل نظر</h1>
        <p>
          اینجا میتونید درباره‌ی هرچیزی گفت‌وگو کنید، ایده بدید و نظر بذارید
        </p>
      </div>
      <img src={Class} alt="Class-Image" />
    </header>
  );
}
