import React from 'react'

const Header = () => {
  return (
    <header className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-2xl font-bold text-sky-400">
          Comtech
        </h1>

        <nav>
          <ul className="flex flex-col md:flex-row gap-6 mt-4 md:mt-0">
            <li><a href="#" className="hover:text-sky-400">Home</a></li>
            <li><a href="#" className="hover:text-sky-400">Features</a></li>
            <li><a href="#" className="hover:text-sky-400">About</a></li>
            <li><a href="#" className="hover:text-sky-400">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header