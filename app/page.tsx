// import Image from "next/image";

// import { AboutUs } from "@/components/AboutUs";
// import Booking from "@/components/booking";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Hero } from "@/components/Hero";
import Services from "@/components/Services";
import TimelineComponent from "@/components/TimelineSection";

export default function Home() {
  return (
    <main>
      <Header/>
      <Hero/>
      <Services/>
      <TimelineComponent></TimelineComponent>
      <FAQ/>
      {/* <Booking/> */}
      <Footer/>
      {/* <AboutUs/> */}
    </main>
  );
}
