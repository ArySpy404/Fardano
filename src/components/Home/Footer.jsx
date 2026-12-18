import {
  Github01FreeIcons,
  Instagram,
  TelegramFreeIcons,
} from "@hugeicons/core-free-icons";
import footerImg from "../../svg/persepolis_vector.svg";
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import "../../css/Home/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <img src={footerImg} alt="takht-jamshid" />
      <div className="about-column">
        <Link to="about">درباره‌ما</Link>
        <Link to="mission">ماموریت‌ما</Link>
        <Link to="contact">تماس با ما</Link>
        <Link to="rule">قوانین و مقررات</Link>
      </div>

      <div className="access-column">
        <Link to="/articles">مقالات</Link>
        <Link to="/forum">انجمن گفت‌وگو</Link>
        <Link to="/create-lyric">ابزار های هوشمند</Link>
      </div>
      <div className="our-links">
        <p>با ما همرا باشید؛ برای ساختن فردایی روشن تر...</p>

        <div className="links">
          <a href="github.com">
            <HugeiconsIcon icon={Github01FreeIcons} />
          </a>
          <a href="intagram.com">
            <HugeiconsIcon icon={Instagram} />
          </a>
          <a href="telegram.org">
            <HugeiconsIcon icon={TelegramFreeIcons} />
          </a>
        </div>

        <div className="name-logo">
          <span className="logo"></span>
          <h1 className="footer-name">فردانو</h1>
        </div>
        <div className="developers">
          <p>ساخته شده با عشق توسط تیم آرکا</p>
        </div>
      </div>
    </footer>
  );
}
