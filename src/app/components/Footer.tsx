export default function Footer() {
  return (
    <div className="flex flex-col h-full py-6 px-10 bg-white">
      <div className="flex text-black justify-evenly">
        <div className="flex flex-col w-full">
          <span className="font-semibold mb-1">DEALERSHIP</span>
          <span>Book your free consultant now</span>
          <span>08123456789</span>
          <span className="max-w-60">
            ITS Main Street, Keputih, Sukolilo District, Surabaya, East Java
          </span>
        </div>
        <div className="flex flex-col w-full">
          <span className="font-semibold mb-1">Menu</span>
          <span>Home</span>
          <span>About</span>
          <span>Inventory</span>
          <span>Service</span>
        </div>
        <div className="flex flex-col w-full">
          <span className="font-semibold mb-1">Fast Links</span>
          <span>Book</span>
          <span>Privacy Police</span>
          <span>Contact Us</span>
          <span>My Accout</span>
          <span>Wishlist</span>
        </div>
        <div className="flex flex-col w-full">
          <span className="font-semibold mb-1">
            Subscribe to out newsletter
          </span>
          <span>Stay up to date with the latest news</span>
          <div className="flex mt-8 border rounded-lg">
            <input
              type="text"
              className="w-full px-2 py-1 rounded-md focus:outline-none"
              placeholder="Email"
            />
            <button className="py-2 px-3 text-white bg-black rounded-md">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <span className="text-black mt-8">
        Copyright @ Dealership. All Rights Reserved
      </span>
    </div>
  );
}
