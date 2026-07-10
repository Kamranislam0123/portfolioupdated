import React from 'react'

const Skills = () => {
  const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React",
      "Next.js", "Vue.js", "Tailwind CSS", "Shadcn UI", "Responsive Design"
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      "Node.js", "PHP", "Laravel", "Django",
      "MySQL", "MongoDB", "REST API Development", "API Integration", "ERP System Architecture"
    ]
  },
  {
    title: "Tools & UI/UX",
    skills: [
      "Git & GitHub", "Vite", "Figma", "UI/UX Design", "Product Design", "Responsive Design"
    ]
  },
  {
    title: "IT Support & Maintenance",
    skills: [
      "Software Troubleshooting", "Software Maintenance", "Bug Fixing",
      "System Installation", "Configuration & Deployment", "CRM/ERP Support",
      "Client Technical Support", "Quality Assurance", "Issue Diagnosis", "Production Support"
    ]
  }
]

  return (
    <section id="skills" className="py-10 border-b border-gray-100">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Skills & Expertise</h2>
      <div className="space-y-6">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="flex flex-col md:flex-row gap-3 md:gap-8 border-b border-slate-100 pb-6 last:border-0 last:pb-0">
            <div className="md:w-1/4 flex-shrink-0">
              <h3 className="text-base font-semibold text-slate-800">{category.title}</h3>
            </div>
            <div className="md:w-3/4 flex flex-wrap gap-2">
              {category.skills.map((skill, index) => (
                <div 
                  key={index} 
                  className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-full text-sm text-slate-700 font-medium hover:border-primary hover:text-primary hover:bg-white hover:shadow-sm transition-all cursor-default"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
