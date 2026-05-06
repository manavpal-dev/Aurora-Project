function Newsletter() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-zinc-950 to-black overflow-hidden">
      
      {/* Background Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Main Container */}
        <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] px-6 sm:px-10 lg:px-16 py-16 overflow-hidden">
          
          {/* Inner Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-transparent"></div>

          {/* Content */}
          <div className="relative z-10 text-center">
            
            {/* Small Label */}
            <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-5">
              Stay Connected
            </p>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Discover Exclusive Luxury Fragrances
            </h2>

            {/* Description */}
            <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto mt-6">
              Subscribe to receive exclusive updates, luxury fragrance launches,
              premium offers, and timeless scent inspirations directly to your inbox.
            </p>

            {/* Input + Button */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              
              {/* Input */}
              <input
                type="email"
                placeholder="Enter your email address"
                className="
                  flex-1
                  bg-white/5
                  border border-white/10
                  backdrop-blur-xl
                  rounded-full
                  px-6
                  py-4
                  text-white
                  placeholder:text-zinc-500
                  outline-none
                  focus:border-yellow-500/50
                  transition-all
                  duration-300
                "
              />

              {/* Button */}
              <button
                className="
                  bg-yellow-500
                  text-black
                  px-8
                  py-4
                  rounded-full
                  font-semibold
                  tracking-wide
                  transition-all
                  duration-300
                  hover:bg-yellow-400
                  hover:scale-105
                  hover:shadow-[0_0_30px_rgba(255,215,0,0.4)]
                "
              >
                Subscribe
              </button>
            </div>

            {/* Bottom Text */}
            <p className="text-zinc-500 text-sm mt-6">
              No spam. Only premium fragrance updates and exclusive offers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;