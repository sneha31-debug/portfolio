import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Global Air Pollution Analysis',
            description: 'End-to-end data analysis pipeline covering data collection, cleaning, AQI analysis, geographic comparison, pollutant study, health risk evaluation, and correlation insights with presentation-ready visuals.',
            technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'],
            image: '/air-pollution.png',
            github: 'https://github.com/sneha31chepurwar/global-air-pollution',
            demo: 'https://github.com/sneha31chepurwar/global-air-pollution',
            featured: true
        },
        {
            title: 'Campus Buddy',
            description: 'A unified event management platform where students browse events, register instantly, and organizers manage participants, approvals, and event details through a streamlined dashboard powered by React and Supabase.',
            technologies: ['React', 'JavaScript', 'Supabase', 'Authentication'],
            image: '/campus-buddy.png',
            github: 'https://github.com/sneha31chepurwar/campus-buddy',
            demo: 'https://campus-buddy-demo.vercel.app',
            featured: true
        },
        {
            title: 'Apply Peak',
            description: 'A streamlined job application workflow where job seekers browse openings, apply instantly, and track application status, while employers manage job postings and review applicants through an intuitive interface.',
            technologies: ['React', 'JavaScript', 'Responsive UI'],
            image: '/apply-peak.png',
            github: 'https://github.com/sneha31chepurwar/apply-peak',
            demo: 'https://apply-peak-demo.vercel.app',
            featured: true
        }
    ];

    return (
        <section id="projects" className="section projects">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        Here are some of my recent projects that showcase my skills and experience
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className={`project-card glass-card ${project.featured ? 'featured' : ''}`}>
                            <div className="project-image-wrapper">
                                <img src={project.image} alt={project.title} className="project-image" />
                                <div className="project-overlay">
                                    <div className="project-links">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                                            <FaGithub />
                                            <span>Code</span>
                                        </a>
                                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                                            <FaExternalLinkAlt />
                                            <span>Demo</span>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-technologies">
                                    {project.technologies.map((tech, techIndex) => (
                                        <span key={techIndex} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
