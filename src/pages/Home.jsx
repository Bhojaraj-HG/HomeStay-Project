import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";
import Story from "../components/sections/Story";
import Explore from "../components/sections/Explore";
import Transport from "../components/sections/Transport";
import Rooms from "../components/sections/Rooms";
import Testimonial from "../components/sections/Testimonial";
import Gallery from "../components/sections/Gallery";
import Enquiry from "../components/sections/Enquiry";
import FAQ from "../components/sections/FAQ";

function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream">
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <Story />
        <Rooms />
        <Explore />
        <Transport />

        {/* <Testimonial /> */}
        {/* <Gallery /> */}
        <Enquiry />
        {/* <FAQ /> */}
      </main>

      <Footer />
    </div>
  );
}

export default Home;