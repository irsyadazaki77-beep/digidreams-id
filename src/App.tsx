import { CartProvider } from './context/CartContext';
import { Navbar } from './components/layout/Navbar';
import { CartOverlay } from './components/layout/CartOverlay';
import { ContactFooter } from './components/layout/ContactFooter';
import { HeroSection } from './components/sections/HeroSection';
import { MenuSection } from './components/sections/MenuSection';
import { PartnerStrip } from './components/sections/PartnerStrip';
import { SpaceSection } from './components/sections/SpaceSection';
import { ComparisonSection } from './components/sections/ComparisonSection';
import { SeatingSection } from './components/sections/SeatingSection';
import { MemberSection } from './components/sections/MemberSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ReviewsAndFaqSection } from './components/sections/ReviewsAndFaqSection';
import { ClosingSection } from './components/sections/ClosingSection';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  return (
    <CartProvider>
      <Navbar />
      <main>
        <HeroSection />
        <MenuSection />
        <PartnerStrip />
        <SpaceSection />
        <ComparisonSection />
        <SeatingSection />
        <MemberSection />
        <ServicesSection />
        <ReviewsAndFaqSection />
        <ClosingSection />
      </main>
      <ContactFooter />
      <CartOverlay />
    </CartProvider>
  );
}
