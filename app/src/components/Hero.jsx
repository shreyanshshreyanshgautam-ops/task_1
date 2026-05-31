import React from 'react'

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Build Modern
            <span className="text-sky-400"> React Websites</span>
          </h1>

          <p className="mt-6 text-lg text-slate-300">
            Create responsive and beautiful web experiences using
            React and Tailwind CSS.
          </p>

          <button className="mt-8 bg-sky-500 hover:bg-sky-600 px-8 py-3 rounded-lg font-semibold transition">
            Get Started
          </button>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
            alt="Hero"
            className="rounded-2xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  )
}

export default Hero