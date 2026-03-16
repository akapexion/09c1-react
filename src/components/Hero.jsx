import React from 'react'

const Hero = () => {
  return (
    <section
      className="relative h-[70vh] min-h-[480px] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-700/80 via-red-900/60 to-black/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-3xl mx-auto">

        <p className="text-white/60 uppercase tracking-[0.35em] text-xs font-light mb-4">
          Welcome to the experience
        </p>

        <h1 className="text-8xl font-black text-white leading-none mb-6 drop-shadow-2xl">
          HERO <br />
          <span className="text-red-300">SECTION</span>
        </h1>

        <p className="text-white/75 text-lg font-light leading-relaxed max-w-md mx-auto mb-10">
          A bold statement deserves an equally bold stage.
          This is where your story begins.
        </p>

        <div className="flex gap-4 justify-center">
          <button className="bg-white text-red-700 font-semibold text-sm tracking-widest uppercase px-8 py-3 rounded-sm hover:bg-red-100 hover:-translate-y-0.5 transition-all duration-200">
            Get Started
          </button>
          <button className="border border-white/50 text-white font-light text-sm tracking-widest uppercase px-8 py-3 rounded-sm hover:border-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200">
            Learn More
          </button>
        </div>
      </div>

      {/* Bottom scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-[0.65rem] tracking-[0.2em] uppercase">
        <span>Scroll</span>
        <div className="w-px h-9 bg-white/20" />
      </div>
    </section>
  )
}

export default Hero