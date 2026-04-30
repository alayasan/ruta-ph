import {
  RootRoute,
  Route,
  Router,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { RootLayout } from "./routes/__root";
import Home from "./routes/index";
import SearchResults from "./routes/search-results";
import RouteDetail from "./routes/route-detail/[id]";

// Root route
const rootRoute = createRootRoute({
  component: RootLayout,
});

// Index route
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

// Search results route
const searchResultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search-results",
  component: SearchResults,
});

// Route detail route with dynamic ID
const routeDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/route-detail/$id",
  component: RouteDetail,
});

// Create route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  searchResultsRoute,
  routeDetailRoute,
]);

// Create router
export const router = createRouter({ routeTree });

// Register router for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
