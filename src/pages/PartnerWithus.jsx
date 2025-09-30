
"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";


export default function PartnerWithus() {
    const logos = [
        { src: "/partnerlogo/yubai.webp", name: "Company One", alt: "yubai"},
        { src: "/partnerlogo/target.png", name: "Company Two", alt: "yubai" },
        { src: "/partnerlogo/aayanaa.jpg", name: "Company Three", alt: "yubai"},
        { src: "/partnerlogo/Just-Office-Logo.png", name: "Company Four", alt: "yubai" },
        { src: "/partnerlogo/unt-mart.png", name: "Company Five", alt: "yubai" },
        { src: "/partnerlogo/universal.webp", name: "Company Six", alt: "yubai" },
        { src: "/partnerlogo/aftaab.png", name: "Company Six", alt: "yubai" },
    ];

    return (
        <div className="bg-white py-16 px-6">
            {/* Header Section */}
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-[#2D236D]">
                    Partner With Us
                </h1>
                <p className="mt-4 text-gray-600 text-lg">
                    Join hands with us to grow together. We collaborate with innovative
                    companies to build impactful solutions and create value.
                </p>
            </div>

            {/* Logo Slider */}
            <div className="mt-12 mx-auto max-w-6xl">
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={30}
                    slidesPerView={2}
                    loop={true}
                    autoplay={{ delay: 1000, disableOnInteraction: false }}
                    breakpoints={{
                        640: { slidesPerView: 3 },
                        768: { slidesPerView: 4 },
                        1024: { slidesPerView: 5 },
                    }}
                >
                    {logos.map((logo, idx) => (
  <SwiperSlide key={idx}>
    <div className="flex flex-col items-center justify-center p-4">
    
       
          <img
            src={logo.src}
            alt={logo.alt}
            className="h-16 w-32 object-contain" // fixed height & width
          />
   
    </div>
  </SwiperSlide>
))}

                </Swiper>
            </div>

            {/* Call to Action */}
            <div className="mt-16 text-center">
                <a
                    href="/contact"
                    className="inline-block px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
                >
                    Become a Partner
                </a>
            </div>
        </div>
    );
}

