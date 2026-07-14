const menuIcon = document.querySelector('menu-icon');
const navLinks = document.querySelector('nav-links');   

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
}

const projects = [
  {
    title: "Tutoring Web",
    image: "Tutoringdeployed.png",
    description:
      "A tutoring platform connecting learners and tutors.",
    liveDemo: "https://klaastutoring.netlify.app/",
    github: "https://github.com/Kaizerklaas"
  },

  {
    title: "Kubo Online Store",
    image: "kubo online.png",
    description:
      "An ecommerce platform for branded clothing.",
    liveDemo: "https://kuboooonline.netlify.app/",
    github: "https://github.com/Kaizerklaas"
  },

  {
    title: "Hospital Management System",
    image: "hospital.png",
    description:
      "Java Spring Boot project for managing patients and doctors.",
    liveDemo: "#",
    github: "https://github.com/Kaizerklaas"
  }
];

const projectsGrid = document.getElementById("projects-grid");

projects.forEach(project => {
  projectsGrid.innerHTML += `
    <div class="project-card">
      <img src="${project.image}" alt="${project.title}">
      <div class="project-info">
        <h3>${project.title}</h3>
        <p>${project.description}</p>

        <div class="btn-group">
          <a href="${project.liveDemo}" target="_blank" class="btn">
            Live Demo
          </a>

          <a href="${project.github}" target="_blank" class="btn">
            GitHub Repo
          </a>
        </div>
      </div>
    </div>
  `;
});


const experiences = [
  {
    company: "WeThinkCode",
    role: "Alumn",
    period: "March 2023 - April 2023"
  },

  {
    company: "Codveda",
    role: "Web Development Intern",
    period: "2025"
  }
];

const experienceGrid = document.getElementById("experience-grid");

experiences.forEach(exp => {
  experienceGrid.innerHTML += `
    <div class="grid-card">
      <i class="fa-solid fa-briefcase"></i>

      <span>${exp.company}</span>

      <h3>${exp.role}</h3>

      <p>${exp.period}</p>
    </div>
  `;
});