import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Clock, MapPin, Star } from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import {
  INR_PER_DAY_PER_PERSON,
  STATIC_DESTINATIONS,
  formatInr,
  inrToUsd,
} from "../data/destinations";

const tamilNaduDests = STATIC_DESTINATIONS.filter((d) => !d.isInternational);
const worldDests = STATIC_DESTINATIONS.filter((d) => d.isInternational);

const WHY_ITEMS = [
  {
    emoji: "🛡️",
    title: "Secure Booking",
    desc: "Bank-grade security with multiple payment options including GPay, PayPal, and crypto.",
  },
  {
    emoji: "🏨",
    title: "Top Resorts",
    desc: "Curated selection of the finest resorts at each destination, from heritage hotels to luxury retreats.",
  },
  {
    emoji: "💰",
    title: "Best Prices",
    desc: "Fixed transparent pricing at ₹1,999/day with no hidden fees. Best price guarantee.",
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  const handleCardClick = (id: bigint) => {
    navigate({ to: "/destination/$id", params: { id: id.toString() } });
  };

  return (
    <div className="min-h-screen">
      <Navbar transparent />

      {/* Tamil Nadu Hero */}
      <section
        data-ocid="home.tamilnadu.section"
        className="relative min-h-[90vh] flex flex-col justify-end overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/generated/tamilnadu-hero.dim_1200x500.jpg"
            alt="Tamil Nadu"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        </div>

        <div className="relative container mx-auto px-4 pb-16 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-block bg-primary/90 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              🌟 Featured Destination
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
              Discover the Soul
              <br />
              <span className="text-yellow-300">of Tamil Nadu</span>
            </h1>
            <p className="text-white/85 text-lg md:text-xl max-w-2xl mb-8">
              Ancient temples, vibrant festivals, golden beaches — Tamil Nadu is
              a living tapestry of culture, history, and divine beauty.
            </p>
            <div className="flex flex-wrap gap-4 text-white/80 text-sm mb-8">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-yellow-300" />
                <span>3 Iconic Destinations</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-yellow-300" fill="currentColor" />
                <span>4.9 Rated</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-yellow-300" />
                <span>From ₹{formatInr(INR_PER_DAY_PER_PERSON)}/day</span>
              </div>
            </div>
          </motion.div>

          {/* Tamil Nadu sub-destination cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {tamilNaduDests.map((dest, i) => (
              <motion.div
                key={dest.id.toString()}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                data-ocid={`home.destination.card.${i + 1}`}
                className="destination-card relative rounded-2xl overflow-hidden cursor-pointer group h-56"
                onClick={() => handleCardClick(dest.id)}
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-lg">{dest.emoji}</span>
                    <span className="text-white/80 text-xs font-medium">
                      {dest.country}
                    </span>
                  </div>
                  <h3 className="font-display text-white font-bold text-lg leading-tight">
                    {dest.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-yellow-300 text-sm font-semibold">
                      ₹{formatInr(INR_PER_DAY_PER_PERSON)}/day
                    </span>
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                      Book Now →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* World Destinations */}
      <section data-ocid="home.world.section" className="world-gradient py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block text-sm font-semibold text-cyan-300 uppercase tracking-widest mb-3">
              ✈ Explore the World
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Global Adventures Await
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              From the temples of Thailand to the streets of Paris — book your
              dream journey today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {worldDests.map((dest, i) => (
              <motion.div
                key={dest.id.toString()}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                data-ocid={`home.destination.card.${tamilNaduDests.length + i + 1}`}
                className="destination-card bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden cursor-pointer group border border-white/10"
                onClick={() => handleCardClick(dest.id)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 right-3 text-2xl">
                    {dest.emoji}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-white/60 text-xs font-medium mb-1">
                    {dest.country}
                  </p>
                  <h3 className="font-display text-white font-bold text-xl mb-3">
                    {dest.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-300 font-bold text-base">
                        ₹{formatInr(INR_PER_DAY_PER_PERSON)}
                      </p>
                      <p className="text-white/50 text-xs">
                        ${inrToUsd(INR_PER_DAY_PER_PERSON)} USD / day
                      </p>
                    </div>
                    <Button
                      size="sm"
                      className="bg-primary text-white hover:bg-primary/90 font-semibold"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(dest.id);
                      }}
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why TravelTamil */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Why Travel With Us?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Trusted by thousands of travelers for seamless, memorable
              journeys.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY_ITEMS.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-2xl bg-muted/50 border border-border"
              >
                <div className="text-5xl mb-4">{item.emoji}</div>
                <h3 className="font-display text-xl font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
