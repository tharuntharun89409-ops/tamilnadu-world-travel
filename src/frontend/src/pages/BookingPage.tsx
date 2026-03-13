import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Loader2, Minus, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import {
  INR_PER_DAY_PER_PERSON,
  STATIC_DESTINATIONS,
  formatInr,
  inrToUsd,
} from "../data/destinations";
import { generateBookingId, saveBooking } from "../data/localBooking";

export default function BookingPage() {
  const { id } = useParams({ from: "/booking/$id" });
  const navigate = useNavigate();

  const dest = STATIC_DESTINATIONS.find((d) => d.id.toString() === id);

  const [days, setDays] = useState(3);
  const [people, setPeople] = useState(2);
  const [foodIncluded, setFoodIncluded] = useState(false);
  const [resort, setResort] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [loading, setLoading] = useState(false);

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

  const totalInr = days * people * INR_PER_DAY_PER_PERSON;
  const totalUsd = inrToUsd(totalInr);

  const handleSubmit = () => {
    if (!resort) {
      toast.error("Please select a resort");
      return;
    }
    if (!guestName.trim() || !guestEmail.trim()) {
      toast.error("Please enter your name and email");
      return;
    }

    setLoading(true);
    const bookingId = generateBookingId();
    saveBooking({
      id: bookingId,
      destination: dest,
      resort,
      numDays: days,
      numPeople: people,
      foodIncluded,
      guestName,
      guestEmail,
      totalInr,
      bookingDate: new Date().toISOString(),
      status: "pending",
    });
    navigate({
      to: "/payment/$bookingId",
      params: { bookingId },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <button
            type="button"
            onClick={() => navigate({ to: "/destination/$id", params: { id } })}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 mt-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {dest.name}
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl">{dest.emoji}</span>
              <div>
                <h1 className="font-display text-3xl font-bold">
                  Book Your Trip
                </h1>
                <p className="text-muted-foreground">to {dest.name}</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Trip Details */}
              <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                <h2 className="font-display text-xl font-bold">Trip Details</h2>

                {/* Days */}
                <div className="space-y-2">
                  <Label className="font-semibold">Number of Days</Label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      onClick={() => setDays((d) => Math.max(1, d - 1))}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={days}
                      onChange={(e) =>
                        setDays(
                          Math.max(1, Math.min(30, Number(e.target.value))),
                        )
                      }
                      className="w-20 text-center text-xl font-bold border border-border rounded-xl py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      data-ocid="booking.days.input"
                    />
                    <button
                      type="button"
                      className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      onClick={() => setDays((d) => Math.min(30, d + 1))}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <span className="text-muted-foreground text-sm">
                      days (max 30)
                    </span>
                  </div>
                </div>

                {/* People */}
                <div className="space-y-2">
                  <Label className="font-semibold">Number of People</Label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      onClick={() => setPeople((p) => Math.max(1, p - 1))}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={people}
                      onChange={(e) =>
                        setPeople(
                          Math.max(1, Math.min(20, Number(e.target.value))),
                        )
                      }
                      className="w-20 text-center text-xl font-bold border border-border rounded-xl py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      data-ocid="booking.people.input"
                    />
                    <button
                      type="button"
                      className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      onClick={() => setPeople((p) => Math.min(20, p + 1))}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <span className="text-muted-foreground text-sm">
                      people (max 20)
                    </span>
                  </div>
                </div>

                {/* Food */}
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-semibold">Food Included</Label>
                    <p className="text-sm text-muted-foreground">
                      Full board meals during your stay
                    </p>
                  </div>
                  <Switch
                    checked={foodIncluded}
                    onCheckedChange={setFoodIncluded}
                    data-ocid="booking.food.toggle"
                  />
                </div>

                {/* Resort */}
                <div className="space-y-2">
                  <Label className="font-semibold">Select Resort</Label>
                  <Select value={resort} onValueChange={setResort}>
                    <SelectTrigger
                      data-ocid="booking.resort.select"
                      className="w-full"
                    >
                      <SelectValue placeholder="Choose your resort" />
                    </SelectTrigger>
                    <SelectContent>
                      {dest.resorts.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Guest Info */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h2 className="font-display text-xl font-bold mb-4">
                  Guest Information
                </h2>
                <Tabs defaultValue="guest">
                  <TabsList className="w-full mb-4">
                    <TabsTrigger value="guest" className="flex-1">
                      Book as Guest
                    </TabsTrigger>
                    <TabsTrigger value="login" className="flex-1">
                      Login / Register
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="guest" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="guestName">Full Name</Label>
                      <Input
                        id="guestName"
                        placeholder="Your full name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        data-ocid="booking.guest_name.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guestEmail">Email Address</Label>
                      <Input
                        id="guestEmail"
                        type="email"
                        placeholder="your@email.com"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        data-ocid="booking.guest_email.input"
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="login">
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">
                        Sign in to save your booking to your account
                      </p>
                      <Button className="bg-primary text-white">
                        Login with Internet Identity
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            {/* Price Summary */}
            <div className="lg:sticky lg:top-24 self-start">
              <div className="bg-card rounded-2xl border border-border shadow-card p-6">
                <h2 className="font-display text-xl font-bold mb-4">
                  Price Summary
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Per person / day
                    </span>
                    <span>₹{formatInr(INR_PER_DAY_PER_PERSON)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Days</span>
                    <span>× {days}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">People</span>
                    <span>× {people}</span>
                  </div>
                  {foodIncluded && (
                    <div className="flex justify-between text-green-600">
                      <span>Food Included</span>
                      <span>✓</span>
                    </div>
                  )}
                  <div className="border-t border-border pt-3 mt-3">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total (INR)</span>
                      <span className="text-primary">
                        ₹{formatInr(totalInr)}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted-foreground text-sm mt-1">
                      <span>Total (USD)</span>
                      <span>${totalUsd}</span>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full mt-6 bg-primary text-white hover:bg-primary/90 font-semibold py-6 text-base"
                  onClick={handleSubmit}
                  disabled={loading}
                  data-ocid="booking.submit_button"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                      Processing...
                    </>
                  ) : (
                    "Proceed to Payment →"
                  )}
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-3">
                  🔒 Secure booking. No hidden fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
