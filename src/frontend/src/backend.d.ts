import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Destination {
    id: bigint;
    name: string;
    isInternational: boolean;
    description: string;
    popularResorts: Array<Resort>;
}
export interface Booking {
    resort: Resort;
    destination: Destination;
    foodIncluded: boolean;
    bookingId: bigint;
    guestInfo: GuestInfo;
    numDays: bigint;
    bookingDate: Time;
    isConfirmed: boolean;
    numPeople: bigint;
    totalPriceINR: bigint;
}
export interface GuestInfo {
    userId?: Principal;
    name: string;
    isUser: boolean;
    email: string;
}
export interface Resort {
    name: string;
    rating: bigint;
}
export interface UserProfile {
    name: string;
    email: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    confirmBooking(bookingId: bigint): Promise<void>;
    createBooking(destinationId: bigint, resortName: string, numDays: bigint, numPeople: bigint, foodIncluded: boolean, guestInfo: GuestInfo): Promise<bigint>;
    getBookingById(bookingId: bigint): Promise<Booking>;
    getBookingsByUser(userId: Principal): Promise<Array<Booking>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDestinations(): Promise<Array<Destination>>;
    getResorts(destinationId: bigint): Promise<Array<Resort>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
