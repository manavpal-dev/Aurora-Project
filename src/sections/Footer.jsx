import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
function Footer() {
  const quickLinks = [
    "Home",
    "About",
    "Collection",
    "Testimonials",
  ];

  const collections = [
    "Royal Amber",
    "Midnight Oud",
    "Velvet Noir",
    "Golden Essence",
  ];

  return (
    <footer className="relative bg-black overflow-hidden border-t border-white/10">
      
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 relative z-10">
        
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Section */}
          <div>
            <h2 className="text-3xl font-bold tracking-[0.3em] text-white">
              AURORA
            </h2>

            <p className="text-zinc-400 leading-relaxed mt-6">
              Experience timeless luxury fragrances crafted with elegance,
              sophistication, and unforgettable aroma.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li
                  key={index}
                  className="group flex items-center gap-2 text-zinc-400 hover:text-yellow-500 transition-all duration-300 cursor-pointer"
                >
                  <ArrowUpRight
                    size={16}
                    className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  />

                  {link}
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-6">
              Collections
            </h3>

            <ul className="space-y-4">
              {collections.map((item, index) => (
                <li
                  key={index}
                  className="group flex items-center gap-2 text-zinc-400 hover:text-yellow-500 transition-all duration-300 cursor-pointer"
                >
                  <ArrowUpRight
                    size={16}
                    className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  />

                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-6">
              Follow Us
            </h3>

            <div className="flex items-center gap-5">
              
              <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-yellow-500 hover:border-yellow-500/30 hover:scale-110 transition-all duration-300 cursor-pointer">
                <FaInstagram />
              </div>

              <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-yellow-500 hover:border-yellow-500/30 hover:scale-110 transition-all duration-300 cursor-pointer">
                <FaFacebookF />
              </div>

              <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-yellow-500 hover:border-yellow-500/30 hover:scale-110 transition-all duration-300 cursor-pointer">
                <FaTwitter />
              </div>
            </div>

            {/* Contact */}
            <div className="mt-8">
              <p className="text-zinc-500">
                support@aurora.com
              </p>

              <p className="text-zinc-500 mt-2">
                +1 (234) 567-890
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <p className="text-zinc-500 text-sm text-center md:text-left">
            © 2026 Aurora Fragrance. All rights reserved.
          </p>

          <p className="text-zinc-500 text-sm text-center md:text-right">
            Designed with elegance & luxury.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;