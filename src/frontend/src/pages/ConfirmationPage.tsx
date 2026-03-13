import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "@tanstack/react-router";
import { Calendar, CheckCircle2, Home, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { formatInr, inrToUsd } from "../data/destinations";
import { type LocalBooking, loadBooking } from "../data/localBooking";

export default function ConfirmationPage() {
  const { bookingId } = useParams({ from: "/confirmation/$bookingId" });
  const navigate = useNavigate();

  const [booking, setBooking] = useState<LocalBooking | null>(null);

  useEffect(() => {
    const b = loadBooking();
    if (b) setBooking(b);
  }, []);

  const totalInr = booking ? booking.totalInr : 0;
  const bookingDate = booking
    ? new Date(booking.bookingDate).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Celebration Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="text-center py-12"
          >
            <div className="inline-block relative mb-6">
              <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-16 h-16 text-green-500" />
              </div>
              <span className="absolute -top-2 -right-2 text-3xl animate-bounce">
                🎉
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Booking Confirmed!
            </h1>
            <p className="text-muted-foreground text-lg">
              Your adventure is all set. Have an amazing trip!
            </p>
            <div className="inline-block bg-green-50 border border-green-200 rounded-full px-6 py-2 mt-4">
              <span className="text-green-700 font-semibold text-sm">
                Booking Ref: #TT{bookingId.padStart(6, "0")}
              </span>
            </div>
          </motion.div>

          <div className="space-y-6">
            {/* Booking Details */}
            {booking && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-2xl border border-border p-6"
              >
                <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Trip Details
                </h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Destination</p>
                    <p className="font-semibold">{booking.destination.name}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Resort</p>
                    <p className="font-semibold">{booking.resort}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-semibold">{booking.numDays} days</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Travellers</p>
                    <p className="font-semibold">{booking.numPeople} people</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Food</p>
                    <p className="font-semibold">
                      {booking.foodIncluded ? "✓ Included" : "Not included"}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Booked On</p>
                    <p className="font-semibold">{bookingDate}</p>
                  </div>
                </div>
                <div className="border-t border-border mt-4 pt-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-muted-foreground text-sm">
                        Total Paid
                      </p>
                      <p className="font-display text-3xl font-bold text-green-600">
                        ₹{formatInr(totalInr)}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        ${inrToUsd(totalInr)} USD
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="bg-green-100 text-green-700 text-sm font-semibold px-4 py-2 rounded-full">
                        ✓ Payment Confirmed
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Email Receipt Prototype */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="bg-card rounded-2xl border border-border overflow-hidden"
            >
              <div className="bg-primary px-6 py-4 flex items-center gap-3">
                <Mail className="w-5 h-5 text-white" />
                <h2 className="font-display text-lg font-bold text-white">
                  Email Confirmation
                </h2>
                <span className="ml-auto bg-white/20 text-white text-xs px-2 py-1 rounded-full">
                  Prototype
                </span>
              </div>
              <div className="p-6">
                <div className="bg-muted/50 rounded-xl p-4 font-mono text-sm space-y-2 border border-border">
                  <div className="flex gap-2">
                    <span className="text-muted-foreground w-16 flex-shrink-0">
                      From:
                    </span>
                    <span>bookings@traveltamil.com</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-muted-foreground w-16 flex-shrink-0">
                      To:
                    </span>
                    <span>{booking?.guestEmail ?? "your@email.com"}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-muted-foreground w-16 flex-shrink-0">
                      Subject:
                    </span>
                    <span>Your booking is confirmed! 🎉</span>
                  </div>
                  <div className="border-t border-border pt-3 mt-3 space-y-1 font-sans">
                    <p>
                      Dear <strong>{booking?.guestName ?? "Traveller"}</strong>,
                    </p>
                    <p className="mt-2">
                      Your booking with TravelTamil has been confirmed!
                    </p>
                    <p className="mt-2">
                      <strong>Destination:</strong>{" "}
                      {booking?.destination.name ?? "—"}
                      <br />
                      <strong>Resort:</strong> {booking?.resort ?? "—"}
                      <br />
                      <strong>Duration:</strong> {booking?.numDays ?? "—"} days
                      <br />
                      <strong>Travellers:</strong> {booking?.numPeople ?? "—"}{" "}
                      people
                      <br />
                      <strong>Total Paid:</strong> ₹{formatInr(totalInr)} ($
                      {inrToUsd(totalInr)} USD)
                      <br />
                      <strong>Booking Ref:</strong> #TT
                      {bookingId.padStart(6, "0")}
                    </p>
                    <p className="mt-3">Safe travels! 🌏</p>
                    <p>— The TravelTamil Team</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>A confirmation email has been sent to your inbox</span>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <Button
                variant="outline"
                className="py-6 text-base font-semibold"
                onClick={() => navigate({ to: "/" })}
                data-ocid="confirmation.home.button"
              >
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <Button
                className="py-6 text-base font-semibold bg-primary text-white hover:bg-primary/90"
                onClick={() => navigate({ to: "/" })}
                data-ocid="confirmation.bookings.button"
              >
                View My Bookings
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
