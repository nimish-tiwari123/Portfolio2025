import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect, useRef } from "react";
import { appRoutesConstants } from "./appRoutesConstants.js";
import { Home, Projects, AboutContact, Contact, Pachoo, Brevio, Linxed, Ftact, Slate, Ludo, AIWorkflow } from "../pages/index.js";
import { Footer, Navbar } from "../layout/index.js";

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();

  const previousPath = useRef();

  useLayoutEffect(() => {
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: samePage && !reduceMotion ? "smooth" : "instant" });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);

  return null;
};

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path={appRoutesConstants.home} element={<Home />} />
        <Route path={appRoutesConstants.myWork} element={<Projects />} />
        <Route path={appRoutesConstants.aiWorkflow} element={<AIWorkflow />} />
        <Route path={appRoutesConstants.contact} element={<Contact />} />
        <Route
          path={appRoutesConstants.aboutContact}
          element={<AboutContact />}
        />
        <Route path={appRoutesConstants.pachoo} element={<Pachoo />} />
        <Route path={appRoutesConstants.brevio} element={<Brevio />} />
        <Route path={appRoutesConstants.linxed} element={<Linxed />} />
        <Route path={appRoutesConstants.ftact} element={<Ftact />} />
        <Route path={appRoutesConstants.slate} element={<Slate />} />
        <Route path={appRoutesConstants.ludo} element={<Ludo />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default AppRoutes;
