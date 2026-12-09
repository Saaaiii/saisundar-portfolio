const githubUsername = "Saaaiii";
const excludedRepositories = new Set(["saaaiii", "saisundar-portfolio"]);
const projectsWithoutPublicDemos = new Set(["coffee_website"]);
const privateProjects = [
    {
        name: "Expense Tracker",
        description: "A live app for tracking personal expenses.",
        demo_url: "https://expense-trackerfrontend-beryl.vercel.app/"
    },
    {
        name: "Appless EV Charging Website",
        description: "A mobile-focused EV charging website.",
        demo_url: "https://evcharging.tesas.co.in/mobile/auth"
    }
];
const fallbackProjects = [
    {
        name: "Applymate_AI",
        description: "An intelligent job application assistant for resume tailoring, cover letter generation, and application tracking.",
        language: "Python",
        html_url: "https://github.com/Saaaiii/Applymate_AI"
    },
    {
        name: "age_calculator",
        description: "A responsive age calculator that shows your exact age, total days lived, and a countdown to your next birthday.",
        language: "JavaScript",
        html_url: "https://github.com/Saaaiii/age_calculator",
        homepage: "https://saaaiii.github.io/age_calculator/"
    },
    {
        name: "linktree",
        description: "A personal link page for sharing social profiles and connecting with people online.",
        language: "CSS",
        html_url: "https://github.com/Saaaiii/linktree",
        homepage: "https://linnktree.netlify.app/"
    },
    {
        name: "legacy_wheels",
        description: "A used-car marketplace built with React and Django.",
        language: "JavaScript",
        html_url: "https://github.com/Saaaiii/legacy_wheels"
    },
    {
        name: "coffee_website",
        description: "A coffee website showcasing a responsive web design and a live experience.",
        language: "CSS",
        html_url: "https://github.com/Saaaiii/coffee_website",
        homepage: "https://coffee-website-skd13.vercel.app"
    },
    {
        name: "IPL",
        description: "A Python project by Sai Sundar. Visit the repository to explore its implementation.",
        language: "Python",
        html_url: "https://github.com/Saaaiii/IPL"
    },
    {
        name: "My-website",
        description: "A personal web project. Visit the repository to explore its implementation.",
        html_url: "https://github.com/Saaaiii/My-website"
    },
    {
        name: "EV-Simulator",
        description: "An electric vehicle simulation project. Visit the repository to explore its implementation.",
        html_url: "https://github.com/Saaaiii/EV-Simulator"
    },
    {
        name: "college-chat-bot",
        description: "A college enquiry chatbot project. Visit the repository to explore its implementation.",
        language: "HTML",
        html_url: "https://github.com/Saaaiii/college-chat-bot"
    },
    {
        name: "sai-",
        description: "A web development project. Visit the repository to explore its implementation.",
        html_url: "https://github.com/Saaaiii/sai-"
    }
];

const projectGrid = document.querySelector("#project-grid");
const projectStatus = document.querySelector("#project-status");
const savedDescriptions = new Map(fallbackProjects.map((project) => [project.name.toLowerCase(), project.description]));

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function safeExternalUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch {
        return null;
    }
}

function projectIcon(language, name) {
    const text = `${language ?? ""} ${name}`.toLowerCase();
    if (text.includes("python")) return "bx bxl-python";
    if (text.includes("javascript") || text.includes("react")) return "bx bxl-javascript";
    if (text.includes("css") || text.includes("website")) return "bx bx-window";
    if (text.includes("ev") || text.includes("car")) return "bx bx-car";
    if (text.includes("chat")) return "bx bx-message-rounded-dots";
    return "bx bx-code-alt";
}

function renderProject(project) {
    const repositoryUrl = safeExternalUrl(project.html_url);
    const demoUrl = projectsWithoutPublicDemos.has(project.name.toLowerCase())
        ? null
        : safeExternalUrl(project.demo_url || project.homepage);
    const destinationUrl = repositoryUrl || demoUrl;
    if (!destinationUrl) return "";

    const description = project.description || "A personal project by Sai Sundar. Visit the repository to explore the idea and implementation.";
    const topics = Array.isArray(project.topics) ? project.topics.slice(0, 3) : [];
    const tags = [project.language, ...topics].filter(Boolean).slice(0, 4);
    const projectName = escapeHtml(project.name);

    return `
        <article class="project-card">
            <div class="project-card-top">
                <span class="project-glyph"><i class="${projectIcon(project.language, project.name)}" aria-hidden="true"></i></span>
                <a class="project-external-link" href="${escapeHtml(destinationUrl)}" aria-label="${repositoryUrl ? "Open" : "Visit"} ${projectName}${repositoryUrl ? " on GitHub" : ""}">
                    <i class="bx bx-link-external" aria-hidden="true"></i>
                </a>
            </div>
            <h3><a class="project-title-link" href="${escapeHtml(destinationUrl)}">${projectName}</a></h3>
            <p>${escapeHtml(description)}</p>
            <div class="project-tags">
                ${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="project-links">
                ${repositoryUrl ? `<a href="${escapeHtml(repositoryUrl)}">Source code <i class="bx bx-right-arrow-alt" aria-hidden="true"></i></a>` : ""}
                ${demoUrl ? `<a href="${escapeHtml(demoUrl)}">${repositoryUrl ? "Live preview" : "Open live project"} <i class="bx bx-up-arrow-alt" aria-hidden="true"></i></a>` : ""}
            </div>
        </article>`;
}

function displayProjects(projects, status) {
    projectGrid.innerHTML = projects.map(renderProject).join("");
    projectGrid.setAttribute("aria-busy", "false");
    projectStatus.textContent = status;
}

function isPortfolioProject(repository) {
    return repository
        && repository.owner?.login?.toLowerCase() === githubUsername.toLowerCase()
        && !repository.fork
        && !excludedRepositories.has(repository.name.toLowerCase());
}

displayProjects(
    [...privateProjects, ...fallbackProjects],
    `Showing ${privateProjects.length} private project demos and ${fallbackProjects.length} saved public projects while checking GitHub…`
);

async function loadGitHubProjects() {
    const endpoint = `https://api.github.com/users/${githubUsername}/repos?type=owner&per_page=100&sort=updated`;

    try {
        const response = await fetch(endpoint, {
            headers: { Accept: "application/vnd.github+json" }
        });
        if (!response.ok) {
            throw new Error(`GitHub returned HTTP ${response.status}`);
        }

        const repositories = await response.json();
        if (!Array.isArray(repositories)) {
            throw new Error("GitHub returned an unexpected repository list");
        }

        const projects = repositories
            .filter(isPortfolioProject)
            .map((repository) => ({
                ...repository,
                description: repository.description || savedDescriptions.get(repository.name.toLowerCase())
            }));
        if (projects.length === 0) {
            displayProjects(
                [...privateProjects, ...fallbackProjects],
                "GitHub returned no public projects. Showing the saved list and private project demos instead."
            );
            return;
        }

        displayProjects(
            [...privateProjects, ...projects],
            `Showing ${privateProjects.length} private project demos and ${projects.length} public projects from GitHub.`
        );
    } catch (error) {
        console.error("Could not refresh projects from GitHub:", error);
        displayProjects(
            [...privateProjects, ...fallbackProjects],
            `GitHub couldn't refresh the list. Showing ${privateProjects.length} private project demos and ${fallbackProjects.length} saved public projects.`
        );
    }
}

loadGitHubProjects();

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const header = document.querySelector(".site-header");

function closeNavigation() {
    menuToggle.classList.remove("is-open");
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    menuToggle.classList.toggle("is-open", !isOpen);
    navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
});

function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

document.querySelector("#current-year").textContent = new Date().getFullYear();
