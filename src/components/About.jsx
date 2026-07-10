import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-10 border-b border-gray-100">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">About Me</h2>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <p className="text-base text-slate-600 leading-relaxed mb-4">
          I am a dedicated software engineer with a strong foundation in modern web technologies. I enjoy building scalable and responsive web applications that provide seamless user experiences.
        </p>
        <p className="text-base text-slate-600 leading-relaxed">
          Throughout my career, I've had the opportunity to work on various projects ranging from simple landing pages to complex web platforms. My approach combines clean code, modern aesthetics, and performance optimization to deliver top-tier digital products.
        </p>
      </div>
    </section>
  )
}

export default About
