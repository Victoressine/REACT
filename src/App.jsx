import React from "react";
import "./App.css";
import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import ServicesOne from "./Component/ServicesOne";
import ServiceTwo from "./Component/ServiceTwo";
import Doctor from "./Component/Doctor";
import Testimonial from "./Component/Testimonial";
import Blog from "./Component/Blog";
import Questions from "./Component/Questions";
import Contact from "./Component/Contact";
import Footer from "./Component/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ServicesOne />
      <ServiceTwo />
      <Doctor />
      <Testimonial /> 
      <Blog />
      <Questions />
      <Contact />
      <Footer />
   
    </>
  );
}

export default App;
