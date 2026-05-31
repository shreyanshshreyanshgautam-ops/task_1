import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-2xl font-bold text-sky-400">
          Comptech
        </h2>

        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="hover:text-sky-400">Facebook</a>
          <a href="#" className="hover:text-sky-400">Instagram</a>
          <a href="#" className="hover:text-sky-400">LinkedIn</a>
          <a href="#" className="hover:text-sky-400">GitHub</a>
        </div>

        <p className="mt-6 text-slate-400">
          © 2026 All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer