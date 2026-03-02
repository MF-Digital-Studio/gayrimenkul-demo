import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { PropertyDetailPage } from "./pages/PropertyDetailPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "portfoy", Component: PortfolioPage },
      { path: "ilan/:id", Component: PropertyDetailPage },
      { path: "hakkimizda", Component: AboutPage },
      { path: "iletisim", Component: ContactPage },
      {
        path: "*",
        Component: HomePage,
      },
    ],
  },
]);
