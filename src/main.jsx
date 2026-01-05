import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Error from "./error.jsx";
import { Navbar } from "./components"; // Keep Navbar non-lazy for instant shell
import GlobalLoader from "./components/ui/GlobalLoader";

// Lazy load page components
const Hero = React.lazy(() => import("./components/hero/hero.jsx"));
const Events = React.lazy(() => import("./components/events/events.jsx"));
const Guidelines = React.lazy(() => import("./components/guidelines/guildelines.jsx")); // Note: filename typo in original source 'guildelines.jsx'
const Set1 = React.lazy(() => import("./components/projects/set1.jsx"));
const Set2 = React.lazy(() => import("./components/projects/set2.jsx"));
const Judges = React.lazy(() => import("./components/judges/judges.jsx"));
const About = React.lazy(() => import("./components/about/about.jsx"));
const Register = React.lazy(() => import("./components/register/register.jsx"));
const Admin = React.lazy(() => import("./components/admin/Admin.jsx"));

import ReactGA from "react-ga";
ReactGA.initialize("K6F7N5MR4K");
ReactGA.pageview(window.location.pathname + window.location.search);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Suspense fallback={<GlobalLoader />}>
        <Routes>
          <Route
            path="*"
            element={
              <div className="bg-error">
                <Navbar /> <Error />
              </div>
            }
          />
          <Route
            path="/"
            element={
              <div className="bg">
                <Navbar />
                <Hero />
              </div>
            }
          />
          <Route
            path="/events"
            element={
              <div className="events-bg">
                <Navbar />
                <Events />
              </div>
            }
          />
          <Route
            path="/guidelines"
            element={
              <div className="guidelines-bg">
                <Navbar />
                <Guidelines />
              </div>
            }
          />
          <Route
            path="/set2"
            element={
              <div className="set2-bg">
                <Navbar />
                <Set2 />
              </div>
            }
          />
          <Route
            path="/set1"
            element={
              <div className="set1-bg">
                <Navbar />
                <Set1 />
              </div>
            }
          />
          <Route
            path="/about"
            element={
              <div>
                <Navbar />
                <About />
              </div>
            }
          />
          <Route
            path="/judges"
            element={
              <div>
                <Navbar />
                <Judges />
              </div>
            }
          />
          <Route
            path="/register"
            element={
              <div>
                <Navbar />
                <Register />
              </div>
            }
          />
          <Route
            path="/admin"
            element={
              <div>
                <Navbar />
                <Admin />
              </div>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>
);
