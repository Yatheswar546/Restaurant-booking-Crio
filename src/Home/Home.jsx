import React from "react";
import './Home.css'

import Navbar from "../components/NavBar/NavBar";
import HeroServices from "../components/IconLayout/HeroServices";
import SearchBar from "../components/SearchBar/SearchBar";
import HeroBanner from "../components/HeroSlider/HeroBanner";
import HeroSlider from "../components/HeroSlider/HeroSlider";
import OurFamilies from "../components/Sections/OurFamilies/OurFamilies";
import Blogs from "../components/Sections/Blogs/Blogs";
import PatientCaring from "../components/Sections/PatientCaring/PatientCaring";
import FAQs from "../components/Sections/FAQs/FAQs";
import DownloadApp from "../components/Sections/DownloadApp/DownloadApp";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <div>
      {/* Navigation */}
      <Navbar />

      <main>
        {/* Hero Banner */}
        <HeroBanner />

        {/* Restaurant Search */}
        <section className="search-services-wrapper">
          <div className="search-services-container">
            <SearchBar />
            <HeroServices />
          </div>
        </section>

        {/* Promotional Offers Carousel */}
        <HeroSlider />

        {/* Other Homepage Sections */}
        <OurFamilies />

        <Blogs />

        <PatientCaring />

        <FAQs />

        <DownloadApp />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
