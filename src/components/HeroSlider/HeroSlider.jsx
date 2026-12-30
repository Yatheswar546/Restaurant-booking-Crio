import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./HeroSlider.css";

import offer1 from "../../assets/restoffer1.png";
import offer2 from "../../assets/restoffer2.png";

function HeroSlider() {
  // Repeat the two available images to create a continuous carousel
  const slides = [
    offer1,
    offer2,
    offer1,
    offer2,
    offer1,
    offer2
  ];

  return (
    <section className="hero-slider-section">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={3}
        spaceBetween={12}
        centeredSlides={false}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false
        }}
        loop={true}
        speed={700}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 10
          },
          600: {
            slidesPerView: 2,
            spaceBetween: 12
          },
          900: {
            slidesPerView: 3,
            spaceBetween: 12
          }
        }}
        className="restaurant-hero-swiper"
      >
        {slides.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="hero-slide">
              <img
                src={image}
                alt={`Restaurant promotional offer ${index + 1}`}
                className="hero-slide-image"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default HeroSlider;
