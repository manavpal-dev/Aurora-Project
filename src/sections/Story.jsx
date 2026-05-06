import storyImage from "../assets/story.png";
import { Check } from "lucide-react";

function Story() {
  const features = [
    "Premium Natural Ingredients",
    "Long Lasting Luxury Aroma",
    "Handcrafted Signature Essence",
  ];

  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden">
      
      {/* Background Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          
          {/* Left Image */}
          <div className="relative group">
            
            {/* Glow Behind Image */}
            <div className="absolute inset-0 bg-yellow-500/10 rounded-[40px] blur-3xl"></div>

            {/* Decorative Border */}
            <div className="absolute -inset-3 border border-white/10 rounded-[45px]"></div>

            {/* Main Image */}
            <div className="relative overflow-hidden rounded-[40px]">
              <img
                src={storyImage}
                alt="Luxury Perfume"
                className="w-full h-[500px] object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-6 left-6 bg-black/50 backdrop-blur-xl border border-white/10 px-6 py-5 rounded-2xl">
              
              <p className="text-yellow-500 uppercase tracking-[0.3em] text-xs">
                Since 1998
              </p>

              <h3 className="text-white text-2xl font-semibold mt-2">
                Luxury Crafted
              </h3>
            </div>
          </div>

          {/* Right Content */}
          <div className="text-white">
            
            {/* Label */}
            <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-6">
              Our Story
            </p>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Crafting Timeless Luxury Fragrances
            </h2>

            {/* Description */}
            <p className="text-zinc-400 text-lg leading-relaxed mt-8">
              Our perfumes are carefully crafted using rare ingredients and
              refined artistry to create unforgettable fragrances that define
              elegance, confidence, and sophistication.
            </p>

            <p className="text-zinc-400 text-lg leading-relaxed mt-6">
              Every bottle represents passion, craftsmanship, and the pursuit
              of timeless luxury designed for modern individuals.
            </p>

            {/* Features */}
            <div className="mt-10 space-y-5">
              
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                    <Check className="text-yellow-500" size={18} />
                  </div>

                  <p className="text-lg text-zinc-200">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            {/* Button */}
            <button className="mt-12 bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold tracking-wide transition-all duration-300 hover:bg-yellow-400 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,215,0,0.4)]">
              Discover More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Story;