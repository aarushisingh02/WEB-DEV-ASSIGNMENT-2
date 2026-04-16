import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { EventsPage } from "./pages/EventsPage";
import { EventDetailPage } from "./pages/EventDetailPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { LoginPage } from "./pages/LoginPage";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "events", Component: EventsPage },
      { path: "events/:id", Component: EventDetailPage },
      { path: "admin", Component: AdminDashboard },
      { path: "login", Component: LoginPage },
    ],
  },
]);
