import { Navbar } from './components/layout/Navbar';
import { ContactFooter } from './components/layout/ContactFooter';
import { HeroSection } from './components/sections/HeroSection';
import { SpaceSection } from './components/sections/SpaceSection';
import { MenuSection } from './components/sections/MenuSection';
import { EcosystemAndReviews } from './components/sections/EcosystemAndReviews';
import { ClosingSection } from './components/sections/ClosingSection';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SpaceSection />
        <MenuSection />
        <EcosystemAndReviews />
        <ClosingSection />
      </main>
      <ContactFooter />
    </>
  );
}