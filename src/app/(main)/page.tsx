import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PopularRoutes from "@/components/home/PopularRoutes";
import InquiryForm from "@/components/home/InquiryForm";
import Testimonials from "@/components/home/Testimonials";
import AirlinePartners from "@/components/home/AirlinePartners";
import { getSiteSettings } from "@/app/actions/settings";

export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <>
      <HeroSection
        videoUrl={settings.heroVideoUrl}
        videoTitle={settings.heroVideoTitle}
      />
      <TrustBar />
      <WhyChooseUs />
      <PopularRoutes />
      <InquiryForm />
      <Testimonials />
      <AirlinePartners />
    </>
  );
}
