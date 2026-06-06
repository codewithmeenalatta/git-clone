import { useState } from 'react';
import { AiOutlineShoppingCart } from "react-icons/ai";
import Login from './component/Login';
import MyCard from './component/MyCard';

export default function Header() {
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(false);

  const handleShow = () => {
    setShow(!show);
  };

  return (
    <>
      {/* Desktop Header */}
      <header className="w-full bg-white px-6 py-4 border-b border-gray-100 shadow-sm hidden xl:flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <h1 className="text-5xl font-extrabold tracking-tight cursor-pointer">
            <span className="text-[#f8cb46]">blink</span>
            <span className="text-[#54b226]">it</span>
          </h1>
          <div className="pl-4 border-l border-gray-200 cursor-pointer hover:text-gray-900 transition-colors">
            <div className="font-extrabold text-xl text-gray-800">Delivery in 9 Minutes</div>
            <div className="font-medium text-sm text-gray-600">Unit-612B, Tower-A, Jaipur</div>
          </div>
        </div>

        <div className="flex-1 max-w-2xl mx-8 relative">
          <i className="fa-solid fa-magnifying-glass absolute top-1/2 -translate-y-1/2 left-4 text-gray-400"></i>
          <input
            type="search"
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search 'milk'"
            className="w-full px-4 py-3.5 pl-11 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-1 focus:ring-gray-200 focus:border-gray-300 transition-all text-sm font-medium"
          />
        </div>

        <div className="flex items-center gap-6">
          <button className="text-lg font-medium text-gray-700 hover:text-gray-900 transition-colors">
            Login
          </button>
          <button className="flex items-center gap-2 px-4 py-3 text-white font-bold bg-[#0c831f] hover:bg-[#0a701a] rounded-lg transition-colors shadow-sm">
            <AiOutlineShoppingCart className="text-2xl" />
            <span>My Cart</span>
          </button>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="w-full bg-white p-4 border-b border-gray-100 shadow-sm block xl:hidden sticky top-0 z-50">
        <div className="flex justify-between items-center mb-4 relative">
          <div className="flex-1 pr-4 min-w-0 cursor-pointer">
            <div className="font-extrabold text-lg sm:text-xl text-gray-800 truncate">Delivery in 9 Minutes</div>
            <div className="font-medium text-xs sm:text-sm text-gray-600 truncate">Unit-612B, Tower-A, Jaipur</div>
          </div>

          <div className="relative text-3xl text-gray-700">
            <i
              className="fa-regular fa-circle-user cursor-pointer hover:text-gray-900 transition-colors"
              onClick={handleShow}
            ></i>
            {show && (
              <div className="absolute right-0 top-full mt-3 flex flex-col gap-3 bg-white p-4 shadow-xl rounded-xl border border-gray-100 z-50 min-w-[200px] items-center origin-top-right animate-fade-in">
                <Login />
                <MyCard />
              </div>
            )}
          </div>
        </div>

        <div className="w-full relative">
          <i className="fa-solid fa-magnifying-glass absolute top-1/2 -translate-y-1/2 left-4 text-gray-400"></i>
          <input
            type="search"
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for products..."
            className="w-full px-4 py-3 pl-11 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-1 focus:ring-gray-200 transition-all text-sm"
          />
        </div>
      </header>
    </>
  );
}