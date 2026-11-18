import ArticleHeader from '../article/article-header'
import Header from '../article/header'
import Navbar from '../Home/Navbar'

export default function Article () {
    return (
        <div className="article">
            <Navbar/>
            <div className="article-body">
               <Header/>
            <ArticleHeader/> 
            </div>
            
        </div>
    )
}