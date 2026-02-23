import HeroVideo from "./components/HeroVideo";
import CategorySection from "./components/CategorySection";
import DuoSection from "./components/DuoSection";
import CartVideoSection from "./components/CartVideoSection";
import DuoSectionTwo from "./components/DuoSectionTwo";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <HeroVideo />
      <CategorySection />
      <DuoSection />
      <CartVideoSection />
      <DuoSectionTwo />
      <Footer />
    </main>
  );
}
