import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Pages/Home";
import Forum from "./components/Pages/Forum";
import Article from "./components/Pages/article"

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/article" element={<Article/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
