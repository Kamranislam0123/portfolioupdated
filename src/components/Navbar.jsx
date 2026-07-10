import React from 'react'

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-base">
              KI
            </div>
            <span className="font-bold text-base hidden sm:block">Kamran Islam</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-sm text-gray-600 hover:text-primary transition-colors font-medium">About</a>
            <a href="#experience" className="text-sm text-gray-600 hover:text-primary transition-colors font-medium">Experience</a>
            <a href="#skills" className="text-sm text-gray-600 hover:text-primary transition-colors font-medium">Skills</a>
            <a href="#projects" className="text-sm text-gray-600 hover:text-primary transition-colors font-medium">Projects</a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
