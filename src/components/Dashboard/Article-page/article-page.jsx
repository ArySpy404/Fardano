import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import APMain from "./a-p-main";
import "../../../css/Dashboard/article-page/article-page.css";

export default function ArticlePage({ articles = [] }) {
  return (
    <div className="article-page">
      <Navbar />
      <Sidebar />
      <APMain articles={articles} />
    </div>
  );
}
