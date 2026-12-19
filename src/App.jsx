import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Pages/Home";
import Forum from "./components/Pages/Forum";
import Article from "./components/Pages/article";
import "./index.css";
import Auth from "./components/Pages/Auth";
import Dashboard from "./components/Pages/Dashboard";
import About from "./components/Pages/About";
import Topic from "./components/Pages/topic";
import ArticlesPage from "./components/Dashboard/Article-page/article-page";

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/article" element={<Article />} />
          <Route path="/Auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/forum/topic" element={<Topic />} />
          <Route path="/my-articles" element={<ArticlesPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
