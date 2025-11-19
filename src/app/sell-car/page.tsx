import Image from "next/image";
import Link from "next/link";

export default function SellCar() {
  return (
    <div className="flex flex-col bg-black text-white min-h-screen">
      <nav className="flex items-center gap-3 py-4 px-6 border-b border-white/20">
        <Link href="/" className="hover:opacity-80 transition">
          <Image
            src="/assets/arrow-left.svg"
            width={28}
            height={28}
            alt="arrow"
          />
        </Link>
        <h1 className="font-bold text-2xl tracking-tight">Sell Your Car</h1>
      </nav>

      <div className="flex flex-1 px-10 py-5 gap-16 items-start">
        <div className="w-full">
          <div className="flex flex-col w-full h-[340px] border border-white/20 rounded-2xl mb-8 justify-center items-center bg-white/5 hover:bg-white/10 transition">
            <Image
              src="/assets/image.svg"
              width={75}
              height={75}
              alt="image"
              className="opacity-80"
            />
            <span className="text-lg mt-3 opacity-90">Upload Image</span>
          </div>

          <label className="font-bold text-xl">Title</label>
          <input
            type="text"
            placeholder="Example: Ferrari 488 GTB - 2019"
            className="w-full px-4 py-3 mt-2 mb-6 bg-white/5 text-white border border-white/20 rounded-xl placeholder:text-white/40 focus:outline-none focus:border-white focus:bg-white/10 transition-all"
          />

          <label className="font-bold text-xl">Condition</label>
          <div className="flex items-center gap-8 mt-2 mb-6">
            <label className="flex items-center gap-3">
              <input
                type="radio"
                name="condition"
                className="w-5 h-5 accent-lime-300 bg-white/10 rounded-full"
              />
              <span className="text-lg">New</span>
            </label>

            <label className="flex items-center gap-3">
              <input
                type="radio"
                name="condition"
                className="w-5 h-5 accent-lime-300 bg-white/10 rounded-full"
              />
              <span className="text-lg">Used</span>
            </label>
          </div>

          <div className="flex w-full gap-5">
            <div className="w-full">
              <label className="font-bold text-xl">Brand</label>
              <input
                type="text"
                placeholder="Ferrari"
                className="w-full px-4 py-3 mt-2 bg-white/5 text-white border border-white/20 rounded-xl placeholder:text-white/40 focus:outline-none focus:border-white focus:bg-white/10 transition-all"
              />
            </div>
            <div className="w-full">
              <label className="font-bold text-xl">Model</label>
              <input
                type="text"
                placeholder="488 GTB"
                className="w-full px-4 py-3 mt-2 bg-white/5 text-white border border-white/20 rounded-xl placeholder:text-white/40 focus:outline-none focus:border-white focus:bg-white/10 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="w-full mt-[-6px]">
          <label className="font-bold text-xl">Features</label>
          <input
            type="text"
            placeholder="Add custom feature"
            className="w-full px-4 py-3 mt-2 mb-6 bg-white/5 text-white border border-white/20 rounded-xl placeholder:text-white/40 focus:outline-none focus:border-white focus:bg-white/10 transition-all"
          />

          {["Front Parking Sensor", "Cruise Control", "Bluetooth", "Alarm"].map(
            (feat) => (
              <label
                key={feat}
                className="flex items-center gap-3 mb-4 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded-md border border-white/30 bg-white/5 accent-lime-300 hover:border-white transition"
                />
                <span className="text-lg">{feat}</span>
              </label>
            )
          )}

          <div className="flex w-full gap-5 mb-6 mt-3">
            <div className="w-full">
              <label className="font-bold text-xl">Location</label>
              <input
                type="text"
                placeholder="Jakarta, Indonesia"
                className="w-full px-4 py-3 mt-2 bg-white/5 text-white border border-white/20 rounded-xl placeholder:text-white/40 focus:outline-none focus:border-white focus:bg-white/10 transition-all"
              />
            </div>

            <div className="w-full">
              <label className="font-bold text-xl">Price</label>
              <input
                type="number"
                placeholder="3000000000"
                className="w-full px-4 py-3 mt-2 bg-white/5 text-white border border-white/20 rounded-xl placeholder:text-white/40 focus:outline-none focus:border-white focus:bg-white/10 transition-all"
              />
            </div>
          </div>

          <label className="font-bold text-xl">Description</label>
          <textarea
            placeholder="Describe your car"
            className="w-full px-4 py-3 mt-2 mb-6 bg-white/5 text-white border border-white/20 rounded-xl min-h-[150px] placeholder:text-white/40 focus:outline-none focus:border-white focus:bg-white/10 transition-all"
          />

          <button className="bg-lime-300 hover:bg-lime-400 transition-all px-6 py-3 rounded-xl font-semibold text-lg text-black">
            Sell Your Car
          </button>
        </div>
      </div>
    </div>
  );
}
