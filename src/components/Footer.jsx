import React from 'react'

const Footer = () => {
  return (
    <footer id="contact" className="py-8 text-center border-t border-gray-100">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Let's Connect</h2>
        <p className="text-base text-slate-600 mb-6 leading-relaxed">
          I'm currently available for freelance work and open to new opportunities. 
          If you have a project that you want to get started, think you need my help with something or just fancy saying hey, then get in touch.
        </p>
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Kamran Islam. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
