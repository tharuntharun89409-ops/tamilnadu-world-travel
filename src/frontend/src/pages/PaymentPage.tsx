import { Button } from "@/components/ui/button";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { formatInr, inrToUsd } from "../data/destinations";
import {
  type LocalBooking,
  confirmBooking,
  loadBooking,
} from "../data/localBooking";

const PAYMENT_METHODS = [
  {
    id: "gpay",
    label: "Google Pay",
    emoji: "📱",
    color: "#4285F4",
    ocid: "payment.gpay.radio",
  },
  {
    id: "phonepay",
    label: "PhonePe",
    emoji: "💜",
    color: "#5F259F",
    ocid: "payment.phonepay.radio",
  },
  {
    id: "ewallet",
    label: "E-Wallet",
    emoji: "👛",
    color: "#FF6B6B",
    ocid: "payment.ewallet.radio",
  },
  {
    id: "paypal",
    label: "PayPal",
    emoji: "🅿",
    color: "#003087",
    ocid: "payment.paypal.radio",
  },
  {
    id: "crypto",
    label: "Crypto Wallet",
    emoji: "₿",
    color: "#F7931A",
    ocid: "payment.crypto.radio",
  },
  {
    id: "binance",
    label: "Binance Wallet",
    emoji: "🟡",
    color: "#F0B90B",
    ocid: "payment.binance.radio",
  },
];

export default function PaymentPage() {
  const { bookingId } = useParams({ from: "/payment/$bookingId" });
  const navigate = useNavigate();

  const [booking, setBooking] = useState<LocalBooking | null>(null);
  const [selectedMethod, setSelectedMethod] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const b = loadBooking();
    if (b) setBooking(b);
  }, []);

  const totalInr = booking ? booking.totalInr : 0;

  const handleConfirm = () => {
    if (!selectedMethod) {
      toast.error("Please select a payment method");
      return;
    }
    setLoading(true);
    confirmBooking();
    setTimeout(() => {
      navigate({ to: "/confirmation/$bookingId", params: { bookingId } });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 mt-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl font-bold mb-8"
          >
            Complete Your Payment
          </motion.h1>

          <div className="space-y-6">
            {/* Booking Summary */}
            {booking && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-2xl border border-border p-6"
              >
                <h2 className="font-display text-xl font-bold mb-4">
                  Booking Summary
                </h2>
                <div className="grid grid-cols-2 gap-3 text-sm">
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
                </div>
                <div className="border-t border-border mt-4 pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">
                      Total Amount
                    </p>
                    <p className="font-display text-3xl font-bold text-primary">
                      ₹{formatInr(totalInr)}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      ${inrToUsd(totalInr)} USD
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground mb-1">
                      Payment to
                    </p>
                    <div className="bg-primary/10 border border-primary/30 rounded-xl px-4 py-2">
                      <p className="font-display text-lg font-bold text-primary">
                        Tanvi Nishant
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Verified Receiver
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {!booking && (
              <div
                className="bg-card rounded-2xl border border-border p-8 flex items-center justify-center"
                data-ocid="payment.loading_state"
              >
                <Loader2 className="w-6 h-6 animate-spin text-primary mr-3" />
                <span className="text-muted-foreground">
                  Loading booking details...
                </span>
              </div>
            )}

            {/* Payment Methods */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h2 className="font-display text-xl font-bold mb-2">
                Payment Method
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Paying to: <strong>Tanvi Nishant</strong>
              </p>
              <div
                className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                data-ocid="payment.method.select"
              >
                {PAYMENT_METHODS.map((method) => (
                  <button
                    type="button"
                    key={method.id}
                    data-ocid={method.ocid}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`payment-card rounded-xl p-4 text-left transition-all ${
                      selectedMethod === method.id ? "selected" : ""
                    }`}
                  >
                    <span className="text-3xl block mb-2">{method.emoji}</span>
                    <span className="font-semibold text-sm block">
                      {method.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Confirm Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <Button
                className="w-full bg-primary text-white hover:bg-primary/90 font-semibold py-7 text-lg rounded-2xl"
                onClick={handleConfirm}
                disabled={loading}
                data-ocid="payment.confirm_button"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing
                    Payment...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5 mr-2" /> Confirm Payment
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                🔒 This is a prototype. No real payment will be charged.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
