import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import MenuSection from '../components/MenuSection';
import TrustFeatures from '../components/TrustFeatures';
import Pricing from '../components/Pricing';
import CookProfiles from '../components/CookProfiles';
import HyperlocalSection from '../components/HyperlocalSection';
import SignupForms from '../components/SignupForms';
import WhatsAppContact from '../components/WhatsAppContact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks />
      <MenuSection />
      <TrustFeatures />
      <CookProfiles />
      <Pricing />
      <HyperlocalSection />
      <SignupForms />
      <WhatsAppContact />
      <Footer />
    </div>
  );
}
