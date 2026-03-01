import ReachOutSection from "./component/agencey-u";
import ApproachSection from "./component/agency";
import { BrowserRouter } from "react-router-dom";
import HeroSection from "./component/hero";
import Navbar from "./component/nav";
import ServicesSection from "./component/service";
import ParallaxHero from "./component/service-bottom";

export default function App() {
  return (
    <BrowserRouter>
    <div className="bg-[#ebeaea] p-1 relative">
      <Navbar/>
      <HeroSection/>
      <ServicesSection/>
      <ParallaxHero/>
      <ApproachSection/>
      <ReachOutSection/>
    </div>
    </BrowserRouter>
  )
}