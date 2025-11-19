"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CarCarousel from "./components/CarCarousel";
import Footer from "./components/Footer";

export default function Home() {
  const router = useRouter();

  const handleNavigateSell = () => {
    router.push("/sell-car");
  };

  return (
    <div className="bg-black text-white">
      <nav className="flex justify-between items-center sticky top-0 z-50 bg-black/80 backdrop-blur-md py-4 px-10">
        <span className="font-bold text-2xl">Aetherdrive.</span>
        <div className="flex gap-4">
          <Link href={"#home"}>Home</Link>
          <Link href={"#about"}>About</Link>
          <Link href={"#inventory"}>Inventory</Link>
          <Link href={"#services"}>Services</Link>
          <Link href={"#contact"}>Contact</Link>
        </div>
      </nav>
      <section
        id="home"
        className="flex flex-col justify-between w-full h-screen py-15 px-10 bg-[url('/assets/car-home.svg')] bg-cover bg-center scroll-mt-[15px]"
      >
        <span className="flex justify-center font-bold font-krona text-[70px] mt-40 drop-shadow-[0_4px_30px_rgba(0,0,0,1)]">
          FIND YOUR DREAM CAR
        </span>
        <div className="flex justify-between items-center">
          <span className="max-w-[345px]">
            At Dealership, we're committed to providing an exceptional
            car-buying experience that meets your unique needs.
          </span>
          <div className="max-w-[270px] p-4 bg-white rounded-xl">
            <div className="flex mb-2 items-center gap-5">
              <Image
                src={'assets/maps.svg'}
                width={30}
                height={30}
                alt="maps"
              />
              <span className="text-black text-sm underline">View on the map</span>
            </div>  
            <span className="text-gray-700 text-sm">ITS Main Street, Keputih, Sukolilo District, Surabaya, East Java</span>
          </div>
        </div>
      </section>
      <section
        id="about"
        className="flex flex-col w-full h-screen py-15 px-10 scroll-mt-[15px]"
      >
        <div className="flex gap-20 justify-center">
          <Image
            src={"/assets/ferrari.svg"}
            width={100}
            height={100}
            alt="Mobil"
            className="grayscale hover:grayscale-0 transition duration-300"
          />
          <Image
            src={"/assets/toyota.svg"}
            width={105}
            height={105}
            alt="Mobil"
            className="grayscale hover:grayscale-0 transition duration-300"
          />
          <Image
            src={"/assets/honda.svg"}
            width={115}
            height={115}
            alt="Mobil"
            className="grayscale hover:grayscale-0 transition duration-300"
          />
          <Image
            src={"/assets/tesla.svg"}
            width={130}
            height={130}
            alt="Mobil"
            className="opacity-60 hover:opacity-100 transition duration-300"
          />
          <Image
            src={"/assets/audi.svg"}
            width={100}
            height={100}
            alt="Mobil"
            className="opacity-60 hover:opacity-100 transition duration-300"
          />
        </div>
        <div className="flex mt-10 gap-14 h-full">
          <div className="w-full">
            <span className="font-bold font-krona text-5xl">What We Offer</span>
            <p className="my-8">
              Get the best value for your vehicle with our transparent and
              straightforward selling process.
            </p>
            <div>
              <p>
                <span className="font-semibold text-lg mr-2">01</span> We are
                the US&apos;s largest provider, with more patrols in more places
              </p>
              <div className="w-full h-[1px] bg-white mt-1" />
            </div>
            <div className="my-2">
              <p>
                <span className="font-semibold text-lg mr-2">02</span> You get
                24/7 roadside assistance
              </p>
              <div className="w-full h-[1px] bg-white mt-1" />
            </div>
            <div>
              <p>
                <span className="font-semibold text-lg mr-2">03</span> We fix 4
                out of 5 cars at the roadside
              </p>
              <div className="w-full h-[1px] bg-white mt-1" />
            </div>
          </div>
          <div className="flex gap-7 w-full h-full">
            <div className="w-full h-full rounded-2xl py-4 px-6 bg-[url('/assets/car-about-1.svg')] bg-cover bg-center">
              <span className="font-bold font-zen-dots text-4xl">Supercars</span>
              <p className="text-sm mt-1">
                Explore the world of supercars in our Showroom
              </p>
            </div>
            <div className="w-full h-full rounded-2xl py-4 px-6 bg-[url('/assets/car-about-2.svg')] bg-cover bg-center">
              <span className="font-bold font-zen-dots text-4xl">+100</span>
              <p className="text-sm mt-1">Cars of different brands</p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="inventory"
        className="flex flex-col w-full h-screen py-15 px-10 scroll-mt-[15px]"
      >
        <span className="flex justify-center font-bold font-krona text-5xl">
          THE MOST SEARCH CAR
        </span>
        <div className="flex items-center">
          <CarCarousel />
        </div>
      </section>
      <section
        id="services"
        className="flex flex-col w-full h-screen py-15 px-10 justify-between scroll-mt-[15px]"
      >
        <div>
          <h1 className="font-semibold font-krona text-6xl mb-5">Sell your car to</h1>
          <h1 className="font-semibold font-krona text-6xl">our dealership</h1>
          <p className="my-10">
            We are committed to providing our customers with exceptional
            service.
          </p>
          <button
            className="bg-lime-300 flex items-center px-4 py-2 gap-3 text-black font-bold rounded-lg"
            onClick={handleNavigateSell}
          >
            <span className="text-lg">Sell Your Car</span>
          </button>
        </div>
        <div className="flex justify-end">
          <Image
            src={"assets/car-services.svg"}
            width={1000}
            height={1000}
            alt="car"
          />
        </div>
      </section>
      <section
        id="contact"
        className="flex w-full h-screen py-15 px-10 scroll-mt-[15px]"
      >
        <div className="flex flex-col w-full h-full justify-between">
          <div>
            <h1 className="font-semibold font-krona text-6xl mb-5">Start your journey</h1>
            <h1 className="font-semibold font-krona text-6xl">with us today</h1>
            <p className="max-w-[800px] py-10">
              Visit our showroom to experience our wide selection of vehicles
              and top-notch customer service. Prefer to shop online? Browse our
              inventory, schedule a test drive, or get pre-approved for
              financing right from the comfort of your home.
            </p>
            <button className="bg-lime-300 flex items-center px-4 py-2 gap-3 text-black font-bold rounded-lg">
              <span className="text-lg">Contact us</span>
            </button>
          </div>
          <div className="w-fit bg-white py-3 px-4 mt-20 rounded-lg text-black">
            <span>Open hours</span>
            <hr className="my-2" />
            <div className="flex gap-10">
              <div className="flex flex-col">
                <span>Weekdays</span>
                <span>08:30 WIB - 19:30 WIB</span>
              </div>
              <div className="flex flex-col">
                <span>Weekends</span>
                <span>10:00 WIB - 16:00 WIB</span>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[800px] h-full bg-[url('/assets/car-contact.svg')] bg-cover bg-center rounded-xl" />
      </section>
      <Footer/>
    </div>
  );
}
