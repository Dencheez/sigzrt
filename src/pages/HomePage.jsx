import { useState } from "react";
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Marquee from "../components/landing/Marquee";
import Tracklist from "../components/landing/Tracklist";
import TicketBox from "../components/landing/TicketBox";
import Countdown from "../components/landing/Countdown";
import Footer from "../components/landing/Footer";

export default function HomePage() {
  const [quantity, setQuantity] = useState(1);

  const scrollToTickets = () => {
    document.getElementById("tickets")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenCheckout = () => {
    scrollToTickets();
    console.log("Оформление билетов, штук:", quantity);
  };

  return (
    <div className="min-h-screen bg-[#0D0E10] text-white">
      <Navbar onOpenCheckout={handleOpenCheckout} />
      <Hero onScrollToTickets={scrollToTickets} />
      <Marquee />
      <Tracklist />
      <TicketBox
        quantity={quantity}
        setQuantity={setQuantity}
        pricePerTicket={3000}
        currency="₸"
        onCheckout={handleOpenCheckout}
      />
      <Countdown />
      <Footer />
    </div>
  );
}
