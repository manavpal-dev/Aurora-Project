import user1 from "../assets/user1.png";
import user2 from "../assets/user2.png";
import user3 from "../assets/user3.png";
import { Star } from "lucide-react";

function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Sophia Williams",
      role: "Fashion Influencer",
      image: user1,
      review:
        "Absolutely the finest fragrance collection I’ve experienced. The aroma feels luxurious and lasts throughout the day.",
    },
    {
      id: 2,
      name: "James Anderson",
      role: "Creative Director",
      image: user2,
      review:
        "Elegant packaging, premium quality, and unforgettable scents. Every perfume feels unique and sophisticated.",
    },
    {
      id: 3,
      name: "Emma Thompson",
      role: "Luxury Lifestyle Blogger",
      image: user3,
      review:
        "A perfect blend of craftsmanship and luxury. The fragrances truly leave a memorable impression everywhere I go.",
    },
  ];

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Top Content */}
        <div className="text-center max-w-3xl mx-auto">
          
          <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-5">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            What Our Customers Say
          </h2>

          <p className="text-zinc-400 text-lg mt-6 leading-relaxed">
            Thousands of fragrance lovers trust our luxury perfumes for their
            elegance, sophistication, and unforgettable aroma.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          
          {reviews.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[30px] p-8 overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:border-yellow-500/30 hover:shadow-[0_0_40px_rgba(255,215,0,0.15)]"
            >
              
              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-b from-yellow-500/10 to-transparent"></div>

              {/* User Info */}
              <div className="relative z-10 flex items-center gap-4">
                
                <div className="overflow-hidden rounded-full">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                </div>

                <div>
                  <h3 className="text-white text-lg font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-yellow-500 text-sm mt-1">
                    {item.role}
                  </p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mt-6 relative z-10">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-500 text-yellow-500"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-zinc-400 leading-relaxed mt-6 relative z-10">
                “{item.review}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;