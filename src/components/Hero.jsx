import React from 'react'

const Hero = () => {
  return (
    <section className="py-8 md:py-10 border-b border-gray-100">
      <div className="flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 space-y-5 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Hi, I'm <span className="text-primary">Kamran Islam</span>
          </h1>
          <p className="text-base font-medium text-slate-600 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            A passionate software engineer building elegant and modern web experiences. 
            I specialize in front-end development and love turning complex problems into simple, beautiful, and intuitive designs.
          </p>
          <div className="flex gap-4 justify-center md:justify-start pt-2">
            <a href="#contact" className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-[#8ec28b] transition-colors shadow-sm">
              Contact Me
            </a>
            <a href="#projects" className="px-5 py-2.5 bg-white text-sm text-slate-700 border border-slate-200 rounded-lg font-semibold hover:bg-slate-50 transition-colors shadow-sm">
              View Projects
            </a>
          </div>
        </div>
        
        <div className="flex-shrink-0 relative">
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-xl bg-slate-200">
             <img src="/1673200946789.jpg" alt="Kamran Islam" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 md:w-64 md:h-64 bg-primary/20 rounded-full blur-2xl"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
