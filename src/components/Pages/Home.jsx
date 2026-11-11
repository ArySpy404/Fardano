import FeaturedSection from "../Home/FeaturedSection";
import Footer from "../Home/Footer";
import HeroSection from "../Home/HeroSection";
import Navbar from "../Home/Navbar";


export default function Home () {
    return (
        <div className="home">
            <Navbar/>
            <HeroSection/>
            <FeaturedSection/>
            <Footer/>
        </div>
    )
}