import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, MapPin, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import {
  INR_PER_DAY_PER_PERSON,
  STATIC_DESTINATIONS,
  formatInr,
  inrToUsd,
} from "../data/destinations";

export default function DestinationPage() {
  const { id } = useParams({ from: "/destination/$id" });
  const navigate = useNavigate();
  const dest = STATIC_DESTINATIONS.find((d) => d.id.toString() === id);

  if (!dest) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold mb-4">
            Destination not found
          </h2>
          <Button onClick={() => navigate({ to: "/" })}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] mt-14 overflow-hidden">
        <img
          src={dest.image}
          alt={dest.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-3xl">{dest.emoji}</span>
              <Badge className="bg-primary/80 text-white border-0">
                {dest.country}
              </Badge>
              {!dest.isInternational && (
                <Badge className="bg-yellow-400/90 text-yellow-900 border-0">
                  ⭐ Featured
                </Badge>
              )}
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white">
              {dest.name}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-display text-2xl font-bold mb-4">
                About {dest.name}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {dest.description}
              </p>
            </motion.div>

            {/* Resorts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="font-display text-2xl font-bold mb-6">
                Top Resorts
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dest.resorts.map((resort) => (
                  <div
                    key={resort}
                    className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">🏨</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{resort}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((si) => (
                          <Star
                            key={si}
                            className="w-3 h-3 text-yellow-400"
                            fill="currentColor"
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                          5.0
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Booking Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:sticky lg:top-24 self-start"
          >
            <div className="rounded-2xl border border-border bg-card shadow-card p-6">
              <h3 className="font-display text-xl font-bold mb-4">
                Book This Trip
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{dest.country}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4 text-primary" />
                  <span>Suitable for all group sizes</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>Flexible dates, 1–30 days</span>
                </div>
              </div>

              <div className="border-t border-border pt-4 mb-6">
                <p className="text-muted-foreground text-sm mb-1">
                  Price per person / day
                </p>
                <p className="font-display text-3xl font-bold text-primary">
                  ₹{formatInr(INR_PER_DAY_PER_PERSON)}
                </p>
                <p className="text-muted-foreground text-sm">
                  ${inrToUsd(INR_PER_DAY_PER_PERSON)} USD
                </p>
              </div>

              <Button
                className="w-full bg-primary text-white hover:bg-primary/90 font-semibold py-6 text-lg"
                data-ocid="destination.book_button"
                onClick={() =>
                  navigate({
                    to: "/booking/$id",
                    params: { id: dest.id.toString() },
                  })
                }
              >
                Book Now →
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
