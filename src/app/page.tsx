import Hero from '@/components/Hero';
import ServiceStrip from '@/components/ServiceStrip';
import NewProductsSection from '@/components/NewProductsSection';
import CCTVProductsSection from '@/components/CCTVProductsSection';
import NetworkingDevicesSection from '@/components/NetworkingDevicesSection';
import ComputerAccessoriesSection from '@/components/ComputerAccessoriesSection';
import ReviewsSection from '@/components/ReviewsSection';

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceStrip />
      <NewProductsSection />
      <CCTVProductsSection />
      <NetworkingDevicesSection />
      <ComputerAccessoriesSection/>
      <ReviewsSection/>
    </>
  );
}
