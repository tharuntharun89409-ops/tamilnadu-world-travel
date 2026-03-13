import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Resort = {
    name : Text;
    rating : Nat; // 1-5
  };

  type Destination = {
    id : Nat;
    name : Text;
    isInternational : Bool;
    popularResorts : [Resort];
    description : Text;
  };

  module Destination {
    public func compareByName(dest1 : Destination, dest2 : Destination) : Order.Order {
      Text.compare(dest1.name, dest2.name);
    };
  };

  type GuestInfo = {
    name : Text;
    email : Text;
    isUser : Bool;
    userId : ?Principal;
  };

  type Booking = {
    bookingId : Nat;
    destination : Destination;
    resort : Resort;
    numDays : Nat;
    numPeople : Nat;
    foodIncluded : Bool;
    totalPriceINR : Nat;
    bookingDate : Time.Time;
    guestInfo : GuestInfo;
    isConfirmed : Bool;
  };

  module Booking {
    public func compareByUserId(booking1 : Booking, booking2 : Booking) : Order.Order {
      switch (booking1.guestInfo.userId, booking2.guestInfo.userId) {
        case (?userId1, ?userId2) { Principal.compare(userId1, userId2) };
        case (null, ?_) { #less };
        case (?_, null) { #greater };
        case (null, null) { #equal };
      };
    };

    public func compareByDate(booking1 : Booking, booking2 : Booking) : Order.Order {
      if (booking1.bookingDate < booking2.bookingDate) { return #less };
      if (booking1.bookingDate > booking2.bookingDate) { return #greater };
      #equal;
    };
  };

  let destinationsData : [Destination] = [
    {
      id = 1;
      name = "Madurai Meenakshi Amman";
      isInternational = false;
      popularResorts = [{ name = "Heritage Madurai"; rating = 5 }, { name = "JC Residency"; rating = 4 }];
      description = "Famous temple city in Tamil Nadu.";
    },
    {
      id = 2;
      name = "Chennai Marina Beach";
      isInternational = false;
      popularResorts = [{ name = "Taj Fisherman's Cove"; rating = 5 }];
      description = "Longest urban beach in India.";
    },
    {
      id = 3;
      name = "Bangkok, Thailand";
      isInternational = true;
      popularResorts = [
        { name = "Bangkok Marriott Marquis"; rating = 5 },
        { name = "Anantara Riverside Resort"; rating = 4 }
      ];
      description = "Vibrant city with temples and nightlife.";
    },
    {
      id = 4;
      name = "Paris, France";
      isInternational = true;
      popularResorts = [
        { name = "Ritz Paris"; rating = 5 },
        { name = "Le Meurice"; rating = 5 }
      ];
      description = "City of love and architecture.";
    }
  ];

  // State
  let bookings = Map.empty<Nat, Booking>();
  let nextBookingId = List.empty<Nat>();

  // Authorization state for this app instance (AUTHENTICATION COMPONENT MUST-HAVE)
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type as required by frontend
  public type UserProfile = {
    name : Text;
    email : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public data - no authentication required
  public query ({ caller }) func getDestinations() : async [Destination] {
    destinationsData.sort(Destination.compareByName);
  };

  // Public data - no authentication required
  public query ({ caller }) func getResorts(destinationId : Nat) : async [Resort] {
    switch (destinationsData.find(func(d) { d.id == destinationId })) {
      case (null) { Runtime.trap("Destination not found") };
      case (?dest) { dest.popularResorts };
    };
  };

  // Booking creation requires user authentication
  public shared ({ caller }) func createBooking(destinationId : Nat, resortName : Text, numDays : Nat, numPeople : Nat, foodIncluded : Bool, guestInfo : GuestInfo) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create bookings");
    };

    switch (destinationsData.find(func(d) { d.id == destinationId })) {
      case (null) { Runtime.trap("Destination not found") };
      case (?dest) {
        switch (dest.popularResorts.find(func(r) { r.name == resortName })) {
          case (null) { Runtime.trap("Resort not found") };
          case (?resort) {
            let basePrice = 1999;
            let totalPrice = basePrice * numDays * numPeople * (if foodIncluded { 2 } else { 1 });
            let bookingId = switch (nextBookingId.first()) {
              case (null) { 1 };
              case (?id) { id + 1 };
            };

            let booking : Booking = {
              bookingId;
              destination = dest;
              resort;
              numDays;
              numPeople;
              foodIncluded;
              totalPriceINR = totalPrice;
              bookingDate = Time.now();
              guestInfo;
              isConfirmed = false;
            };

            bookings.add(bookingId, booking);
            nextBookingId.add(bookingId);
            bookingId;
          };
        };
      };
    };
  };

  // Booking retrieval by ID - verify ownership or admin
  public query ({ caller }) func getBookingById(bookingId : Nat) : async Booking {
    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        // Check if caller is admin or owns the booking
        let isOwner = switch (booking.guestInfo.userId) {
          case (?userId) { userId == caller };
          case (null) { false };
        };
        
        if (not isOwner and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own bookings");
        };
        
        booking;
      };
    };
  };

  // Booking retrieval by user - verify caller is the user or admin
  public query ({ caller }) func getBookingsByUser(userId : Principal) : async [Booking] {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own bookings");
    };

    bookings.values().toArray().filter(
      func(b) {
        switch (b.guestInfo.userId) {
          case (?id) { id == userId };
          case (null) { false };
        };
      }
    ).sort(Booking.compareByDate);
  };

  // Booking confirmation - verify ownership or admin
  public shared ({ caller }) func confirmBooking(bookingId : Nat) : async () {
    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        // Check if caller is admin or owns the booking
        let isOwner = switch (booking.guestInfo.userId) {
          case (?userId) { userId == caller };
          case (null) { false };
        };
        
        if (not isOwner and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only confirm your own bookings");
        };

        bookings.add(bookingId, { booking with isConfirmed = true });
      };
    };
  };
};
