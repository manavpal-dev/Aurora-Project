import perfume1 from "../assets/perfume1.png";
import perfume2 from "../assets/perfume2.png";
import perfume3 from "../assets/perfume3.png";

function Featured() {
  const perfumes = [
    {
      id: 1,
      name: "Royal Amber",
      category: "Luxury Essence",
      price: "$149",
      image: perfume1,
    },
    {
      id: 2,
      name: "Midnight Oud",
      category: "Premium Collection",
      price: "$179",
      image: perfume2,
    },
    {
      id: 3,
      name: "Velvet Noir",
      category: "Exclusive Fragrance",
      price: "$199",
      image: perfume3,
    },
  ];

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Top Content */}
        <div className="text-center max-w-3xl mx-auto">
          
          <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-5">
            Featured Collection
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Discover Our Signature Luxury Fragrances
          </h2>

          <p className="text-zinc-400 text-lg mt-6 leading-relaxed">
            Explore timeless perfumes crafted with elegance, sophistication,
            and unforgettable aromas designed for modern luxury.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          
          {perfumes.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[30px] overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:border-yellow-500/40 hover:shadow-[0_0_40px_rgba(255,215,0,0.15)]"
            >
              
              {/* Card Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-b from-yellow-500/10 to-transparent"></div>

              {/* Image Section */}
              <div className="relative flex justify-center items-center p-10">
                
                {/* Glow Behind Image */}
                <div className="absolute w-52 h-52 bg-yellow-500/10 rounded-full blur-3xl"></div>

                <img
                  src={item.image}
                  alt={item.name}
                  className="relative z-10 w-[220px] h-[220px] object-contain transition-all duration-700 group-hover:scale-110 group-hover:-translate-y-2"
                />
              </div>

              {/* Content */}
              <div className="px-8 pb-8 relative z-10">
                
                <p className="text-yellow-500 uppercase tracking-[0.3em] text-xs">
                  {item.category}
                </p>

                <h3 className="text-white text-2xl font-semibold mt-4">
                  {item.name}
                </h3>

                <div className="flex items-center justify-between mt-6">
                  
                  <p className="text-2xl font-bold text-white">
                    {item.price}
                  </p>

                  <button className="bg-yellow-500 text-black px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-yellow-400 hover:scale-105">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Featured;