import './CV.css'

const data = {
  name: "S. Sravani",
  location: "Nellore, Andhra Pradesh",
  phone: "X",
  email: "sravani@email.com",
  objective: "To pursue a challenging career in a dynamic organization where I can apply my technical skills, problem-solving abilities, and passion for innovation to contribute effectively to organizational goals while continuously enhancing my knowledge in cutting-edge technologies.",
  education: [
    { level: "B.Tech", institution: "KL University", year: "2025 - 2026", score: "9.87 CGPA", icon: "fa-graduation-cap" },
    { level: "Intermediate (12th)", institution: "Krishna Chaitanya Junior College", year: "2023 - 2025", score: "988 Marks", icon: "fa-book-open" },
    { level: "SSC (10th)", institution: "Z.P.P.G.H.S", year: "2022", score: "562 Marks", icon: "fa-school" }
  ],
  skills: ["Java", "Spring Boot", "React JS", "SQL", "REST API", "HTML/CSS", "Git"],
  projects: [
    {
      title: "Student Management System",
      desc: "A full-stack student management platform featuring a React frontend and Java Spring Boot backend with RESTful APIs, CRUD operations, and database integration for seamless student data handling.",
      tools: ["React JS", "Spring Boot", "Postman", "VS Code"],
      github: "https://github.com/2500032418/student_project"
    },
    {
      title: "Academic Project Management",
      desc: "An academic project management system built with modern JavaScript, featuring task tracking, role-based access control, and collaborative workflows for educational institutions.",
      tools: ["React JS", "Spring Boot", "Postman", "Swagger", "VS Code"],
      github: "https://github.com/2500032418/Sec913_AcademicProject"
    },
    {
      title: "React Employee CRUD App",
      desc: "A responsive React application for managing employee records with full CRUD capabilities, search/filter functionality, and an intuitive user interface for efficient data operations.",
      tools: ["React JS", "VS Code", "Postman"],
      github: "https://github.com/2500032418/react-emp-app-2500032418"
    }
  ],
  tools: ["Postman", "Swagger", "VS Code", "Spring Boot", "Eclipse"],
  photo: "/sravuu.jpeg"
}

const toolIcons = {
  "VS Code": "fa-code",
  "Spring Boot": "fa-leaf",
  "Eclipse": "fa-laptop-code",
  "Postman": "fa-paper-plane",
  "Swagger": "fa-file-alt"
}

function CV() {
  return (
    <div className="cv-wrapper">
      <div className="cv-inner">
        <div className="hero">
          <div className="hero-content">
            <div className="photo-wrap">
              <div className="photo-frame">
                {data.photo ? (
                  <img src={data.photo} alt={data.name} />
                ) : (
                  <div className="photo-placeholder">
                    <i className="fas fa-user"></i>
                    <span>Your Photo</span>
                  </div>
                )}
              </div>
            </div>
            <div className="hero-text">
              <h1>{data.name}</h1>
              <p className="subtitle">Engineering Graduate | Full Stack Developer</p>
              <div className="contact-strip">
                <span><i className="fas fa-map-marker-alt"></i> {data.location}</span>
                <span><i className="fas fa-phone"></i> {data.phone}</span>
                <span><i className="fas fa-envelope"></i> {data.email}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="cv-main">
          <div className="section objective-section">
            <h2 className="section-title"><i className="fas fa-bullseye"></i> Career Objective</h2>
            <p className="objective-text">{data.objective}</p>
          </div>

          <div className="edu-band">
            <h2 className="section-title"><i className="fas fa-graduation-cap"></i> Education</h2>
            <div className="edu-list">
              {data.education.map((edu, i) => (
                <div className="edu-item" key={i}>
                  <div className="edu-icon">
                    <i className={`fas ${edu.icon}`}></i>
                  </div>
                  <div className="edu-info">
                    <h3>{edu.level}</h3>
                    <p className="inst">{edu.institution}</p>
                    <div className="edu-meta">
                      <span><i className="fas fa-calendar"></i> {edu.year}</span>
                      <span className="score-val"><i className="fas fa-star"></i> {edu.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="section">
            <h2 className="section-title"><i className="fas fa-code"></i> Skills</h2>
            <div className="skills-wrap">
              {data.skills.map((skill, i) => (
                <span className="skill-chip" key={i}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="creative-divider">
            <span><i className="fas fa-sparkles"></i> Highlights <i className="fas fa-sparkles"></i></span>
          </div>

          <div className="project-showcase">
            <h2 className="section-title"><i className="fas fa-code-branch"></i> Project Showcase</h2>
            {data.projects.map((proj, i) => (
              <div className="project-card" key={i}>
                <div className="project-glow"></div>
                <div className="project-header">
                  <div className="proj-icon">
                    <i className="fas fa-code"></i>
                  </div>
                  <a href={proj.github} target="_blank" rel="noreferrer" className="project-badge">
                    <i className="fab fa-github"></i> View Repo
                  </a>
                </div>
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
                <div className="project-tools">
                  <span className="label"><i className="fas fa-tools"></i> Crafted with:</span>
                  {proj.tools.map((tool, j) => (
                    <span className="tool-chip" key={j}>{tool}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="section toolkit-section">
            <h2 className="section-title"><i className="fas fa-toolbox"></i> My Toolkit</h2>
            <div className="tools-grid">
              {data.tools.map((tool, i) => (
                <div className="tool" key={i}>
                  <i className={`fas ${toolIcons[tool] || "fa-wrench"}`}></i>
                  <span>{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="download-row">
          <button className="download-btn" onClick={() => window.print()}>
            <i className="fas fa-download"></i> Download CV (PDF)
          </button>
          <a href="https://github.com/2500032418" target="_blank" rel="noreferrer" className="github-link">
            <i className="fab fa-github"></i> GitHub Profile
          </a>
        </div>

        <div className="footer">
          &copy; 2024 {data.name}. All rights reserved.
        </div>
      </div>
    </div>
  )
}

export default CV
