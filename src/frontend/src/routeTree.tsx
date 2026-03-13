import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import BookingPage from "./pages/BookingPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import DestinationPage from "./pages/DestinationPage";
import HomePage from "./pages/HomePage";
import PaymentPage from "./pages/PaymentPage";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const destinationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/destination/$id",
  component: DestinationPage,
});

const bookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/booking/$id",
  component: BookingPage,
});

const paymentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment/$bookingId",
  component: PaymentPage,
});

const confirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/confirmation/$bookingId",
  component: ConfirmationPage,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  destinationRoute,
  bookingRoute,
  paymentRoute,
  confirmationRoute,
]);
