import { LockKeyhole, Mail } from "lucide-react";
import "../../css/Auth/Login.css";
import EnterButton from "./enter-button";

export default function Login() {
  return (
    <div className="login">
      <div className="login-header">
        <h2>خوش‌آمدید</h2>
        <p>برای نوشتن، خواندن و شنیده‌شدن وارد شوید.</p>
      </div>
      <form className="login-form">
        <label className="input-label">ایمیل</label>
        <div className="input-box">
          <Mail />
          <input type="email" placeholder="Fardano@gmail.com" />
        </div>

        <label className="inpu-label">رمزعبور</label>
        <div className="input-box">
          <LockKeyhole />
          <input
            type="password"
            placeholder="از حروف کوچک و بزرگ انگلیسی، نماد و اعداد استفاده کنید"
          />
        </div>
      </form>
      <EnterButton />
    </div>
  );
}
