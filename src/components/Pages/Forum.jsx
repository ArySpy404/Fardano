import "../../css/Forum/Forum.css";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import Header from "../Forum/header";
import Main from "../Forum/main";

export default function Forum() {
  return (
    <div className="forum">
      <Navbar />
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
