import perfume from "../assets/perfume.png";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-black via-zinc-900 to-black pt-28">
      {/* Blur Effects */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-white">
            {/* Small Label */}
            <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-6">
              Premium Fragrance
            </p>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Redefine Your Presence With Luxury Scents
            </h1>

            {/* Description */}
            <p className="text-zinc-400 text-lg mt-8 leading-relaxed max-w-xl">
              Discover timeless fragrances crafted for elegance, confidence, and
              unforgettable impressions. Experience luxury in every drop.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 mt-10">
              <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold tracking-wide transition-all duration-300 hover:bg-yellow-400 hover:scale-105 hover:shadow-[0_0_30px_rgba(234,179,8,0.5)]">
                Explore Collection
              </button>

              <button className="border border-white/20 text-white px-8 py-4 rounded-full font-semibold tracking-wide backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black hover:scale-105">
                View Products
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 mt-14">
              <div>
                <h2 className="text-3xl font-bold text-yellow-500">10K+</h2>
                <p className="text-zinc-400 mt-2">Happy Customers</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-yellow-500">50+</h2>
                <p className="text-zinc-400 mt-2">Luxury Scents</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-yellow-500">4.9</h2>
                <p className="text-zinc-400 mt-2">Customer Rating</p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="relative flex justify-center items-center w-full mt-16 lg:mt-0">
            {/* Background Glow */}
            <div className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px] bg-yellow-500/20 rounded-full blur-3xl"></div>

            {/* Secondary Glow */}
            <div className="absolute top-10 right-10 w-[180px] h-[180px] bg-purple-500/20 rounded-full blur-3xl"></div>

            {/* Decorative Circle */}
            {/* <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[520px] lg:h-[520px] border border-white/10 rounded-full"></div> */}

            {/* Perfume Image */}
            <img
              src={perfume}
              alt="Luxury Perfume"
              className="
    relative z-10
    max-w-full
    h-auto
    object-contain
    w-[220px]
    sm:w-[280px]
    md:w-[340px]
    lg:w-[400px]
    xl:w-[450px]
    transition-all
    duration-700
    hover:scale-105
    hover:-translate-y-3
    drop-shadow-[0_0_45px_rgba(255,215,0,0.35)]
  "
            />

            {/* Floating Card */}
            {/* <div
              className="
      absolute
      bottom-0
      left-1/2
      -translate-x-1/2
      lg:left-0
      lg:translate-x-0
      lg:bottom-10
      bg-white/10
      backdrop-blur-xl
      border border-white/10
      px-5 py-4
      rounded-2xl
      shadow-2xl
      w-[220px]
      sm:w-[260px]
    "
            > */}
              {/* <p className="text-yellow-400 text-[10px] sm:text-xs uppercase tracking-[0.3em]">
                Best Seller
              </p>

              <h3 className="text-white text-lg sm:text-xl font-semibold mt-2">
                Royal Essence
              </h3>

              <p className="text-zinc-300 text-sm mt-1">Luxury Eau De Parfum</p> */}
            {/* </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
