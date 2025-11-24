"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";

export default function CarCarousel() {
  const cars = [
    {
      id: 1,
      name: "FERRARI F8",
      img: "assets/cars/ferrari-f8.svg",
      location: "Surabaya, Jawa Timur",
      fuel: "Pertamax Turbo",
      type: "Manual",
      seats: "2 Seats",
      price: "Rp 980.000.000",
    },
    {
      id: 2,
      name: "AUDI R8",
      img: "assets/cars/audi-r8.svg",
      location: "Surabaya, Jawa Timur",
      fuel: "Pertamax Turbo",
      type: "Manual",
      seats: "2 Seats",
      price: "Rp 900.000.000",
    },
    {
      id: 3,
      name: "HONDA NSX",
      img: "assets/cars/honda-nsx.svg",
      location: "Surabaya, Jawa Timur",
      fuel: "Pertamax Turbo",
      type: "Manual",
      seats: "2 Seats",
      price: "Rp 850.000.000",
    },
    {
      id: 4,
      name: "TOYOTA MK 4",
      img: "assets/cars/toyota-mk4.svg",
      location: "Surabaya, Jawa Timur",
      fuel: "Pertamax Turbo",
      type: "Manual",
      seats: "2 Seats",
      price: "Rp 870.000.000",
    },
    {
      id: 5,
      name: "TESLA Y",
      img: "assets/cars/tesla-x.svg",
      location: "Surabaya, Jawa Timur",
      fuel: "Battery",
      type: "Automatic",
      seats: "4 Seats",
      price: "Rp 950.000.000",
    },
  ];

  return (
    <div className="w-full px-5 pt-10">
      <div className="relative group">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            nextEl: ".nextBtn",
            prevEl: ".prevBtn",
          }}
          spaceBetween={-40}
          slidesPerView={3}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          className="pb-10"
        >
          {cars.map((car) => (
            <SwiperSlide key={car.id}>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 mx-10 border border-white/10 shadow-xl">
                <Image
                  src={car.img}
                  alt={car.name}
                  width={475}
                  height={475}
                  className="mb-3"
                />

                <h1 className="font-bold text-2xl text-white">{car.name}</h1>
                <p className="text-lg text-gray-400">{car.location}</p>

                <div className="flex flex-col gap-1 text-gray-300 mt-3">
                  <div className="flex items-center gap-2">
                    <Image
                      src="assets/fuel.svg"
                      width={20}
                      height={20}
                      alt="fuel"
                    />
                    <span>{car.fuel}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Image
                      src="assets/transmition.svg"
                      width={20}
                      height={20}
                      alt="trans"
                    />
                    <span>{car.type}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Image
                      src="assets/seats.svg"
                      width={20}
                      height={20}
                      alt="seats"
                    />
                    <span>{car.seats}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-5">
                  <span className="text-lime-300 font-semibold">
                    {car.price}
                  </span>
                  <Link href={`/detail/${car.id}`} className="px-4 py-2 bg-lime-300 text-black rounded-lg font-bold">
                    View Details
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          className="
            prevBtn absolute -left-7 top-1/2 -translate-y-1/2 z-20 
            bg-white/20 backdrop-blur-md p-3 rounded-full transition
            opacity-0 pointer-events-none
            group-hover:opacity-100 group-hover:pointer-events-auto
            hover:bg-white/40
          "
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 19L8 12L15 5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          className="
            nextBtn absolute -right-7 top-1/2 -translate-y-1/2 z-20 
            bg-white/20 backdrop-blur-md p-3 rounded-full transition
            opacity-0 pointer-events-none
            group-hover:opacity-100 group-hover:pointer-events-auto
            hover:bg-white/40
          "
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 5L16 12L9 19"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
