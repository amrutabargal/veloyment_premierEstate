import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";
import PropertyManagement from "./pages/PropertyManagement";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Root from "./pages/Root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "properties", Component: Properties },
      { path: "properties/:id", Component: PropertyDetail },
      { path: "property-management", Component: PropertyManagement },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
    ],
  },
]);
