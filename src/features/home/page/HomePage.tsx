import { ContactBand } from '../../../shared/components/ContactBand';
import { Hero } from '../components/Hero';
import { HomeBento } from '../components/HomeBento';
import { HomeCapabilities } from '../components/HomeCapabilities';
import { HomeOverview } from '../components/HomeOverview';
import { HomeShowcase } from '../components/HomeShowcase';
import { TechMarquee } from '../components/TechMarquee';

export const HomePage = () => (
  <>
    <Hero />
    <TechMarquee />
    <HomeShowcase />
    <HomeCapabilities />
    <HomeBento />
    <HomeOverview />
    <ContactBand />
  </>
);
