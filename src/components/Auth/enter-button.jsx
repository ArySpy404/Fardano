import Google from "../../svg/google-logo.svg"
import "../../css/Auth/enter-button.css"

export default function LoginWithGoogleButton() {
  return (
    <div className="enter-button">
      <button className="enter">ورود به رهانو</button>
      <div className="or">یا</div>
      <button className="enter-with-google">
        <img src={Google} alt="" />
        <span>ورود با گوگل</span>
      </button>
    </div>
  );
}
