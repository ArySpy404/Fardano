import ArticleHeader from "../article/article-body";
import Header from "../article/header";
import Footer from "../Home/Footer";
import Navbar from "../Home/Navbar";
import "../../css/article/article.css";

export default function Article() {
  return (
    <div className="article">
      <Navbar />
      <div className="article-page-body">
        <Header />
        <ArticleHeader />
      </div>
      <Footer />
    </div>
  );
}
