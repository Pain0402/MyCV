/**
 * Main Logic
 * Handles Data Injection, Mobile Menu, and General Interactions
 */

// =========================================
// 1. DATA (Mock Data found here)
// =========================================

const skillsData = {
    frontend: [
        { name: 'HTML5/CSS3', level: 95 },
        { name: 'JavaScript (ES6+)', level: 90 },
        { name: 'React.js', level: 85 },
        { name: 'Tailwind CSS', level: 90 }
    ],
    backend: [
        { name: 'Node.js', level: 75 },
        { name: 'Python', level: 85 },
        { name: 'Git/GitHub', level: 85 },
        { name: 'PostgreSQL/MongoDB', level: 80 }
    ],
    ai_ml: [
        { name: 'TensorFlow / Keras', level: 70 },
        { name: 'PyTorch', level: 65 },
        { name: 'OpenCV', level: 75 },
        { name: 'LLMs', level: 80 }
    ]
};

const projectsData = [
    {
        title: 'TechSage',
        description: 'A full-stack RAG AI application allowing users to chat with documents (PDFs), generate summaries, and create quizzes using Google Gemini.',
        tags: ['Vue.js', 'Node.js', 'LangChain', 'PostgreSQL', 'Google Gemini'],
        image: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', // Green gradient for "Sage"
        link: '#',
        github: 'https://github.com/Pain0402/TechSage.git' // Repo link not explicitly found in TechSage files, placeholder used
    },
    {
        title: 'ComicsVerse',
        description: 'A modern cross-platform mobile comics reader featuring real-time comments, vertical/horizontal reading modes, and cloud sync.',
        tags: ['Flutter', 'Supabase', 'Riverpod', 'Dart'],
        image: 'linear-gradient(to right, #ff512f, #dd2476)', // Energetic Red/Pink gradient
        link: 'https://youtu.be/VMs2ck3VO_s?si=gUpXZYO9iv6fliWb', // Demo Video Link
        github: 'https://github.com/25-26Sem1-Courses/ct312hm01-project-Giang0402.git' //
    },
    {
        title: 'CineVerse',
        description: 'A full-stack movie & anime review platform. Features user authentication, watchlists, rating systems, and an admin dashboard for content management.',
        tags: ['Vue.js', 'Node.js', 'Express', 'PostgreSQL', 'Bootstrap'],
        image: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)', // Cinematic dark theme gradient
        link: '#',
        github: '#'
    }
];

// =========================================
// 2. RENDER FUNCTIONS
// =========================================

function renderSkills() {
    const frontendContainer = document.getElementById('frontend-skills');
    const backendContainer = document.getElementById('backend-skills');

    const createSkillItem = (skill) => `
        <div class="skill-card">
            <div class="skill-info">
                <i class="fas fa-code skill-icon"></i>
                <span class="skill-name">${skill.name}</span>
            </div>
            <div class="skill-bar-bg">
                <div class="skill-progress" style="width: 0%" data-width="${skill.level}%"></div>
            </div>
        </div>
    `;

    if (frontendContainer) {
        frontendContainer.innerHTML = skillsData.frontend.map(createSkillItem).join('');
    }
    if (backendContainer) {
        backendContainer.innerHTML = skillsData.backend.map(createSkillItem).join('');
    }

    const aiContainer = document.getElementById('ai-skills');
    if (aiContainer) {
        aiContainer.innerHTML = skillsData.ai_ml.map(createSkillItem).join('');
    }
}

function renderProjects() {
    const container = document.getElementById('projects-container');

    const createProjectCard = (project) => `
        <article class="project-card">
            <div class="project-img">
                <div style="width:100%; height:100%; background: ${project.image};"></div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.link}" class="link-btn"><i class="fas fa-external-link-alt"></i> Demo</a>
                    <a href="${project.github}" class="link-btn"><i class="fab fa-github"></i> Code</a>
                </div>
            </div>
        </article>
    `;

    if (container) {
        container.innerHTML = projectsData.map(createProjectCard).join('');
    }
}

// =========================================
// 3. INTERACTIONS
// =========================================

const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

// Toggle Mobile Menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        hamburger.classList.toggle('active');

        // Animate hamburger lines (simple CSS toggle optional, relying on list visibility)
    });
}

// Close menu when link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
});
