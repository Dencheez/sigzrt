import { useState } from "react";
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Marquee from "../components/landing/Marquee";
import Tracklist from "../components/landing/Tracklist";
import TicketBox from "../components/landing/TicketBox";
import Countdown from "../components/landing/Countdown";
import Footer from "../components/landing/Footer";
import CheckoutModal from "../components/landing/CheckoutModal";

const PRICE_PER_TICKET = 4000;
const CURRENCY = "₸";

export default function HomePage() {
  const [quantity, setQuantity] = useState(1);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const scrollToTickets = () => {
    document.getElementById("tickets")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0D0E10] text-white">
      <Navbar onOpenCheckout={() => setIsCheckoutOpen(true)} />
      <Hero onScrollToTickets={scrollToTickets} />
      <Marquee />
      <Tracklist />
      <TicketBox
        quantity={quantity}
        setQuantity={setQuantity}
        pricePerTicket={PRICE_PER_TICKET}
        currency={CURRENCY}
        onCheckout={() => setIsCheckoutOpen(true)}
      />
      <Countdown />
      <Footer />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        quantity={quantity}
        pricePerTicket={PRICE_PER_TICKET}
        currency={CURRENCY}
      />
    </div>
  );
}