import React from "react";

import Footer from "../Header/Footer";
import HorizontalNav from "../Header/HorizontalNav";
import { useLocation } from "react-router-dom";


const Layout = (props) => {
  const location = useLocation();

  // Define routes where Footer should be hidden
  const noFooterRoutes = ["/add_new_property", "/add_new_project"];
  return (
    <>
      <HorizontalNav />

      {props.children}

     {/* Show Footer only if the current route is NOT in noFooterRoutes */}
     {!noFooterRoutes.includes(location.pathname) && <Footer />}
    </>
  );
};

export default Layout;


