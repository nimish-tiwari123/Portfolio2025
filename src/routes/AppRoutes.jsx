import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { appRoutesConstants } from "./appRoutesConstants.js";
import { Home, Projects, AboutContact, Pachoo, Brevio,Linxed, Ftact,Slate, Ludo } from "../pages/index.js";
import { Footer, Navbar } from "../layout/index.js";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); 
  }, [pathname]);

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
