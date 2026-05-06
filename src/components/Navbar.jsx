import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    "Home",
    "Collection",
    "About",
    "Reviews",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="text-white">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-[0.3em]">
              AURORA
            </h1>
            <p className="text-[10px] tracking-[0.4em] text-yellow-500 mt-1">
              LUXURY FRAGRANCE
            </p>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-10 text-white">
            {navLinks.map((link, index) => (
              <li
                key={index}
                className="relative cursor-pointer text-sm uppercase tracking-widest transition-all duration-300 hover:text-yellow-400"
              >
                {link}

                <span className="absolute left-0 -bottom-2 h-[1px] w-0 bg-yellow-400 transition-all duration-300 hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <button className="hidden md:block bg-yellow-500 text-black px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-yellow-400 hover:scale-105">
            Shop Now
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="bg-black/95 backdrop-blur-xl border-t border-white/10 px-6 py-8">
          <ul className="flex flex-col gap-6 text-white">
            {navLinks.map((link, index) => (
              <li
                key={index}
                className="text-sm uppercase tracking-[0.3em] hover:text-yellow-400 transition-all duration-300 cursor-pointer"
              >
                {link}
              </li>
            ))}
          </ul>

          <button className="mt-8 w-full bg-yellow-500 text-black py-3 rounded-full font-semibold tracking-wide transition-all duration-300 hover:bg-yellow-400">
            Shop Now
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;