import { Navbar } from './components/layout/Navbar';
import { ContactFooter } from './components/layout/ContactFooter';
import { OperationalStrip } from './components/layout/OperationalStrip';
import { HeroSection } from './components/sections/HeroSection';
import { PartnerStrip } from './components/sections/PartnerStrip';
import { SeatingSection } from './components/sections/SeatingSection';
import { SpaceSection } from './components/sections/SpaceSection';
import { MenuSection } from './components/sections/MenuSection';
import { EcosystemSection } from './components/sections/EcosystemSection';
import { ReviewsAndFaqSection } from './components/sections/ReviewsAndFaqSection';
import { ClosingSection } from './components/sections/ClosingSection';

export default function App() {
  return (
    <>
      <OperationalStrip />
      <Navbar />
      <main>
        <HeroSection />
        <PartnerStrip />
        <SeatingSection />
        <SpaceSection />
        <MenuSection />
        <EcosystemSection />
        <ReviewsAndFaqSection />
        <ClosingSection />
      </main>
      <ContactFooter />
    </>
  );
}