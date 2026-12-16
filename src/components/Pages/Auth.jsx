import Footer from "../Home/Footer";
import Navbar from "../Home/Navbar";
import "../../css/Auth/Auth.css";
import Register from "../Auth/Register";
import { useState } from "react";
import Login from "../Auth/Login";
import Banner from "../../svg/image.png"

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="auth"><Navbar />
        <div className="authentication">
            <div className="name-logo">
        <span className="logo"></span>
        <h2>فردانو</h2>
      </div>
      <div className="change-auth">
        <button
          className={isLogin ? "active" : ""}
          onClick={() => setIsLogin(true)}
        >
          ورود
        </button>

        <button
          className={!isLogin ? "active" : ""}
          onClick={() => setIsLogin(false)}
        >
          ثبت‌نام
        </button>
      </div>
      {isLogin ? <Login /> : <Register />}
        </div>
      
      <div className="authentication-banner">
        <img src={Banner} alt="auth-banner" />
      </div>
      <Footer />
    </div>
  );
}
