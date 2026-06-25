import Header from "./components/Header";
import Hero from "./components/Hero";
import PromoBanner from "./components/PromoBanner";
import Benefits from "./components/Benefits";
import Destinations from "./components/Destinations";
import LastMinuteDeals from "./components/LastMinuteDeals";
import OneKeyBanner from "./components/OneKeyBanner";
import Footer from "./components/Footer";
import { getHotelsByTag } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [promoHotels, lastMinuteHotels] = await Promise.all([
    getHotelsByTag("promo"),
    getHotelsByTag("lastMinute"),
  ]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <PromoBanner hotels={promoHotels} />
      <Benefits />
      <Destinations />
      <LastMinuteDeals hotels={lastMinuteHotels} />
      <OneKeyBanner />
      <Footer />
    </div>
  );
}