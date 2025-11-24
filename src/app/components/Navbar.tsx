import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center sticky top-0 z-50 bg-black/80 backdrop-blur-md py-4 px-10">
        <div className="flex gap-2">
          <Image
            src={'/assets/logo.png'}
            width={30}
            height={30}
            alt="logo"
          />
          <span className="font-bold text-2xl">Aetherdrive.</span>
        </div>
        <div className="flex gap-4">
          <Link href={"#home"}>Home</Link>
          <Link href={"#about"}>About</Link>
          <Link href={"#inventory"}>Inventory</Link>
          <Link href={"#services"}>Services</Link>
          <Link href={"#contact"}>Contact</Link>
        </div>
      </div>
  )
}
