import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import Offers from "./components/Offers";
import Reviews from "./components/Reviews";
import SocialFeed from "./components/SocialFeed";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import MobileCTA from "./components/MobileCTA";

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Offers />
        <Reviews />
        <SocialFeed />
        <Visit />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
