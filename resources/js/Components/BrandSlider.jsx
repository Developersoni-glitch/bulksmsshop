import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";

export default function BrandSlider() {

  const brands = [
    { img: "https://www.gtechwebmarketing.com/storage/brands/tata-logo.png", case: true },
    { img: "https://www.gtechwebmarketing.com/storage/brands/burger-king-logo-1999svg-1-removebg-preview.png", case: false },
    { img: "https://www.gtechwebmarketing.com/storage/brands/aditya-birla-group-logosvg-removebg-preview.png", case: true },
    { img: "https://www.gtechwebmarketing.com/storage/brands/dlf-removebg-preview.png", case: false },
    { img: "https://www.gtechwebmarketing.com/storage/brands/y1-10-removebg-preview-1.png", case: true },
    { img: "https://www.gtechwebmarketing.com/storage/brands/paisabazaar-1-removebg-preview.png", case: false },
    { img: "https://www.gtechwebmarketing.com/storage/brands/capgimini-removebg-preview.png", case: true },
    { img: "https://www.gtechwebmarketing.com/storage/brands/ficci-removebg-preview.png", case: false },
  ];

  return (
    <section className="py-16 bg-white overflow-hidden">

      <h2 className="text-center text-3xl md:text-4xl font-bold mb-12 text-gray-800">
        Trusted by <span className="text-blue-600">leading businesses</span>
      </h2>

      <Swiper
        modules={[Autoplay, FreeMode]}
        slidesPerView={"auto"}
        spaceBetween={60}
        loop={true}
        freeMode={true}
        speed={4000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        
      >

        {brands.concat(brands).map((brand, index) => (
          <SwiperSlide key={index} className="!w-auto">

            <div className="group relative flex items-center justify-center">

              {/* LOGO */}
              <img
                src={brand.img}
                alt="brand"
                className="
                  h-24 md:h-24 w-auto object-contain
                  w-auto object-contain

                  opacity-60 grayscale
                  group-hover:opacity-100
                  group-hover:grayscale-0
                  group-hover:scale-125

                  transition duration-500 ease-in-out
                  cursor-pointer
                "
              />

              {/* CASE STUDY - ALWAYS VISIBLE */}
              {/* {brand.case && (
                <div className="
  absolute -bottom-2 left-1/2 -translate-x-1/2
  bg-orange-600 text-white text-[10px] px-2 py-[2px]
  rounded-full shadow-sm

  transition duration-300
  group-hover:scale-105
">
  Case Study
</div>
              )} */}

            </div>

          </SwiperSlide>
        ))}

      </Swiper>

    </section>
  );
}