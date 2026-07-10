import React from 'react'

const Experience = () => {
const experiences = [
  {
    title: "Executive, Software Development",
    company: "Datascape IT Limited · Full-time",
    period: "Feb 2025 - Mar 2026",
    description:
      "Maintained and enhanced e-commerce CRM and ERP systems, including inventory, order, and client management modules. Improved system stability by diagnosing root causes, resolving critical issues, delivering ERP/CRM feature updates, and supporting deployment, configuration, and technical troubleshooting across client environments."
  },
  {
    title: "Frontend Developer, UI/UX",
    company: "Faios AI – Remote, Ireland · Contract",
    period: "Jul 2025 - Dec 2025",
    description:
      "Led frontend and UI/UX development for an AI-powered recruitment platform. Designed and developed the landing page, improved user conversion flow, and created the product architecture and user journey aligned with business requirements."
  },
  {
    title: "Software Engineer",
    company: "Dotpot iT · Full-time",
    period: "Dec 2023 - Dec 2024",
    description:
      "Developed frontend architecture for an AI-based large-scale e-commerce platform with strong focus on UI/UX design. Collaborated with backend developers for seamless API integration and reduced integration-related issues."
  }
]

const education = [
  {
    degree: "Bachelor of Science in Computer Science & Engineering (CSE)",
    institution: "Stamford University Bangladesh",
    period: "2018 - 2023"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Kushtia Islamia College",
    period: "2017"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Kushtia Zilla School",
    period: "2015"
  }
]

  return (
    <section id="experience" className="py-10 border-b border-gray-100">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-6 border-l-2 border-primary/30">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1.5"></div>
                <h3 className="text-lg font-semibold text-slate-800">{exp.title}</h3>
                <div className="flex justify-between items-center mt-1 mb-2">
                  <span className="text-sm text-primary font-medium">{exp.company}</span>
                  <span className="text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{exp.period}</span>
                </div>
                <p className="text-base text-slate-600 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Education</h2>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="relative pl-6 border-l-2 border-primary/30">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1.5"></div>
                <h3 className="text-lg font-semibold text-slate-800">{edu.degree}</h3>
                <div className="flex justify-between items-center mt-1 mb-2">
                  <span className="text-sm text-slate-700 font-medium">{edu.institution}</span>
                  <span className="text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{edu.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
