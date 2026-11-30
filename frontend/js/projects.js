
const API_URL = "https://personal-portfolio-api-eshn.onrender.com/api/projects";

const projectContainer = document.getElementById("project-container");

async function displayProjects() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        projectContainer.innerHTML = "";

        if (!result.success || result.data.length === 0) {
            projectContainer.innerHTML = "<p>No projects available.</p>";
            return;
        }

        result.data.forEach(function(project) {
            const projectCard = document.createElement("div");

            projectCard.classList.add("project-card");

            projectCard.innerHTML = `
                <p class="project-category">Web Development</p>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p class="project-tech">
                    <strong>Tech Stack:</strong>
                    ${project.technologies.join(", ")}
                </p>
                <a href="${project.liveLink || project.githubLink}"
                   class="project-link"
                   target="_blank">
                    View Project →
                </a>
            `;

            projectContainer.appendChild(projectCard);
        });

    } catch (error) {
        console.error("Error loading projects:", error);
        projectContainer.innerHTML = "<p>Unable to load projects.</p>";
    }
}

displayProjects();
git status --short