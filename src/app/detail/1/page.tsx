import Image from "next/image";
import Link from "next/link";

export default function DetailPage() {
  return (
    <div className="flex py-4 px-5 bg-black h-screen gap-8">
      <div className="flex flex-col w-[2500px] h-full text-white">
        <div className="flex items-center gap-3">
          <Link href={"/"}>
            <Image
              src={"/assets/arrow-left.svg"}
              width={30}
              height={30}
              alt="arrow"
              className="hover:opacity-70 transition"
            />
          </Link>
          <span className="font-bold text-2xl tracking-tight">
            FERRARI F8 - 2019
          </span>
        </div>

        <div className="flex flex-col h-full gap-8 mt-4">
          <div className="flex flex-col w-full h-[410px] bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-xl justify-between">
            <div className="flex justify-end w-full gap-3">
              <div className="flex gap-1 font-semibold text-gray-700 py-1 px-3 bg-white rounded-full shadow">
                <Image
                  src={"/assets/star.svg"}
                  width={22}
                  height={22}
                  alt="star"
                  className="opacity-80"
                />
                <span className="text-sm">4.8</span>
              </div>
              <div className="flex gap-1 font-semibold text-gray-700 py-1 px-3 bg-white rounded-full shadow">
                <Image
                  src={"/assets/miles.svg"}
                  width={18}
                  height={18}
                  alt="miles"
                  className="opacity-80"
                />
                <span className="text-sm">4.8 Miles</span>
              </div>
              <div className="flex gap-1 font-semibold text-gray-700 py-1 px-3 bg-white rounded-full shadow">
                <Image
                  src={"/assets/location.svg"}
                  width={18}
                  height={18}
                  alt="location"
                  className="opacity-80"
                />
                <span className="text-sm">67 Trips</span>
              </div>
            </div>

            <Image
              src={"/assets/cars/detail/ferrari-f8.svg"}
              width={100}
              height={100}
              alt="car"
              className="w-full p-10 -mt-10 drop-shadow-xl"
            />
          </div>

          <div className="flex flex-col w-full h-full bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
            <h1 className="font-bold text-2xl mb-5">Vehicle Features</h1>

            <div className="flex w-full h-full gap-12">
              <div className="flex flex-col">
                <h1 className="font-bold text-xl">Safety</h1>
                <p className="font-medium">Side Slip Control (SSC) 6.1</p>
                <p className="font-medium">
                  F1-Traction Control System (F1-TCS)
                </p>
                <p className="font-medium">Ferrari Dynamic Enhancer (FDE)</p>
              </div>

              <div className="flex flex-col">
                <h1 className="font-bold text-xl">Convenience</h1>
                <p className="font-medium">Keyless Entry & Start</p>
                <p className="font-medium">
                  Park Assist System with 360° camera
                </p>
                <p className="font-medium">Automatic Air Conditioning</p>
              </div>

              <div className="flex flex-col">
                <h1 className="font-bold text-xl">Additional</h1>
                <p className="font-medium">340 km/h Maximum speed</p>
                <p className="font-medium">0–100 km/h in 2.9 sec</p>
                <p className="font-medium">Lightweight composite body</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-full h-full bg-white/5 border border-white/10 backdrop-blur-sm py-8 px-14 text-white rounded-2xl shadow-xl justify-between">
        <h1 className="flex justify-center font-bold text-5xl">Car Details</h1>

        <div className="grid grid-cols-3 gap-5">
          <div className="flex flex-col h-36 p-4 bg-[#ededed] rounded-xl shadow-inner hover:shadow-xl transition">
            <Image
              src={"/assets/seat.svg"}
              width={50}
              height={50}
              alt="seat"
              className="opacity-70"
            />
            <div className="mt-auto">
              <h1 className="text-gray-600 text-sm">Capacity</h1>
              <span className="text-black font-semibold">2 Seats</span>
            </div>
          </div>

          <div className="flex flex-col h-36 p-4 bg-[#ededed] rounded-xl shadow-inner hover:shadow-xl transition">
            <Image
              src={"/assets/charge.svg"}
              width={50}
              height={50}
              alt="charge"
              className="opacity-70"
            />
            <div className="mt-auto">
              <h1 className="text-gray-600 text-sm">Engine Out</h1>
              <span className="text-black font-semibold">670 HP</span>
            </div>
          </div>

          <div className="flex flex-col h-36 p-4 bg-[#ededed] rounded-xl shadow-inner hover:shadow-xl transition">
            <Image
              src={"/assets/max-speed.svg"}
              width={50}
              height={50}
              alt="speed"
              className="opacity-70"
            />
            <div className="mt-auto">
              <h1 className="text-gray-600 text-sm">Max Speed</h1>
              <span className="text-black font-semibold">250 km/h</span>
            </div>
          </div>

          <div className="flex flex-col h-36 p-4 bg-[#ededed] rounded-xl shadow-inner hover:shadow-xl transition">
            <Image
              src={"/assets/steer.svg"}
              width={50}
              height={50}
              alt="steer"
              className="opacity-70"
            />
            <div className="mt-auto">
              <h1 className="text-gray-600 text-sm">Advance</h1>
              <span className="text-black font-semibold">Autopilot</span>
            </div>
          </div>

          <div className="flex flex-col h-36 p-4 bg-[#ededed] rounded-xl shadow-inner hover:shadow-xl transition">
            <Image
              src={"/assets/charge.svg"}
              width={50}
              height={50}
              alt="charge"
              className="opacity-70"
            />
            <div className="mt-auto">
              <h1 className="text-gray-600 text-sm">Single Charge</h1>
              <span className="text-black font-semibold">405 Miles</span>
            </div>
          </div>

          <div className="flex flex-col h-36 p-4 bg-[#ededed] rounded-xl shadow-inner hover:shadow-xl transition">
            <Image
              src={"/assets/parking.svg"}
              width={50}
              height={50}
              alt="parking"
              className="opacity-70"
            />
            <div className="mt-auto">
              <h1 className="text-gray-600 text-sm">Advance</h1>
              <span className="text-black font-semibold">Auto Parking</span>
            </div>
          </div>
        </div>

        <div className="p-6 border border-white/20 bg-white/10 rounded-2xl shadow-xl">
          <h1 className="font-bold text-3xl mb-4">Price Detail</h1>

          <div className="flex justify-between text-lg">
            <span className="font-semibold">Car</span>
            <span className="font-semibold">Rp. 980.000.000,00</span>
          </div>

          <div className="flex justify-between mt-1 text-lg">
            <span className="font-semibold">Admin</span>
            <span className="font-semibold">Rp. 500.000,00</span>
          </div>

          <div className="flex justify-between mt-2 text-xl font-bold">
            <span>Total</span>
            <span>Rp. 980.500.000,00</span>
          </div>
          <button className="bg-lime-300 w-full mt-5 px-4 py-2 gap-3 text-black font-bold rounded-lg">
            <span className="text-lg">Book Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
