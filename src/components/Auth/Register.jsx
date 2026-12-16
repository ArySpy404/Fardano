import { LockKeyhole, Mail, User } from "lucide-react";
import "../../css/Auth/Register.css";
import EnterButton from "./enter-button";

export default function Register() {
  return (
    <div className="register">
      <div className="register-header">
        <h2>خوش‌آمدید</h2>
        <p>برای نوشتن، خواندن و شنیده‌شدن وارد شوید.</p>
      </div>
      <form className="register-form">
        <label className="input-label">نام‌کاربری</label>
        <div className="input-box">
          <User />
          <input type="text" />
        </div>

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

        <label className="inpu-label">تکرار رمز عبور</label>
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
