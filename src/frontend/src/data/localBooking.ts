import type { StaticDestination } from "./destinations";

export interface LocalBooking {
  id: string;
  destination: StaticDestination;
  resort: string;
  numDays: number;
  numPeople: number;
  foodIncluded: boolean;
  guestName: string;
  guestEmail: string;
  totalInr: number;
  bookingDate: string;
  status: "pending" | "confirmed";
}

const KEY = "traveltamil_booking";

export function saveBooking(booking: LocalBooking): void {
  localStorage.setItem(KEY, JSON.stringify(booking));
}

export function loadBooking(): LocalBooking | null {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as LocalBooking;
  } catch {
    return null;
  }
}

export function confirmBooking(): void {
  const booking = loadBooking();
  if (booking) {
    booking.status = "confirmed";
    localStorage.setItem(KEY, JSON.stringify(booking));
  }
}

export function generateBookingId(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
