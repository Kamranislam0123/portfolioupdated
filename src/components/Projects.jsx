import React from 'react'

const Projects = () => {
const projects = [
  {
    title: "ERP System (Flagship Project)",
    description:
      "Designed and built a business-agnostic ERP system using Laravel and Vue.js. The system includes inventory management, order processing, and client/vendor record management, with a flexible architecture adaptable for businesses across different industries.",
    link: "#",
    tags: ["Laravel", "Vue.js", "ERP", "MySQL"]
  },
  {
    title: "Telerx - Digital Healthcare Platform",
    description:
      "Designed and developed a digital healthcare ecosystem in Bangladesh focused on e-health and telemedicine solutions, enabling seamless healthcare access through technology-driven services.",
    link: "https://telerxbd.com/",
    tags: ["Healthcare", "Telemedicine", "Web Application"]
  },
  {
    title: "BeshBuys - E-Commerce Website",
    description:
      "Developed a complete e-commerce platform with modern shopping features, product management, and user-friendly interfaces to deliver a smooth online shopping experience.",
    link: "https://beshbuys.com",
    tags: ["E-Commerce", "Web Development", "Frontend"]
  },
  {
    title: "Zaiqa BD",
    description:
      "Built a combined catering service and grocery shopping platform with integrated order management functionality, allowing customers to manage food and grocery purchases efficiently.",
    link: "#",
    tags: ["E-Commerce", "Order Management", "Web App"]
  },
  {
    title: "UMCL Model Club",
    description:
      "Developed a complete club management website featuring an integrated shop, lounge booking system, and event booking functionalities to enhance member engagement.",
    link: "https://umcl.club/",
    tags: ["React", "Booking System", "CMS"]
  },
  {
    title: "Faios AI",
    description:
      "Developed an AI-powered recruitment platform with candidate search capabilities and AI-driven interview solutions, improving the efficiency of modern hiring processes.",
    link: "https://fiosai.io/",
    tags: ["AI", "Recruitment", "Frontend", "UI/UX"]
  }
]

  return (
    <section id="projects" className="py-10 border-b border-gray-100">
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Featured Projects</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="h-48 bg-slate-200 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-xl group-hover:scale-105 transition-transform duration-300">
                Project Image
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {project.title}
              </h3>

              <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="text-primary font-bold inline-flex items-center gap-1 text-sm">
                View Project

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </div>

            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Projects