
import React from "react";
import Hero from "../component/hero";
import Services from "../component/services";
import PopularServices from "../component/popularService";
import BeautyExperts from "../component/beautyExperts";
import WhyChoose from "../component/whyChoose";
import BeautyDifference from "../component/beautyDifference";
import Testimonials from "../component/testimonials";
import BecomePartner from "../component/BecomePartner";
import SelfCareBanner from "../component/SelfCareBanner";
import Footer from "../component/Footer";

function App() {
  return (
    <>
       <Hero />
      <Services/>
       <PopularServices />
       <BeautyExperts/>
       <WhyChoose />
        <BeautyDifference />
         <Testimonials />
          <BecomePartner />
          <SelfCareBanner/>
           <Footer />
    </>   

  );
}

export default App;
