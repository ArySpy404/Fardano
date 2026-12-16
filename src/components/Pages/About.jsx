import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import AboutMain from "../about/about-main";
import "../../css/about/about.css";
import AboutHeader from "../about/about-header";

export default function About() {
  return (
    <div className="about">
      <Navbar />
      <AboutHeader />
      <AboutMain />
      <Footer />
    </div>
  );
}
