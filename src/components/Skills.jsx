import {
    FaReact, FaNodeJs, FaDatabase, FaGitAlt,
    FaHtml5, FaCss3Alt, FaJs, FaDocker
} from 'react-icons/fa';
import {
    SiMongodb, SiExpress, SiTailwindcss,
    SiTypescript, SiFirebase, SiNextdotjs
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            category: 'Frontend Development',
            skills: [
                { name: 'React', icon: <FaReact /> },
                { name: 'JavaScript', icon: <FaJs /> },
                { name: 'TypeScript', icon: <SiTypescript /> },
                { name: 'HTML', icon: <FaHtml5 /> },
                { name: 'CSS', icon: <FaCss3Alt /> },
                { name: 'Tailwind CSS', icon: <SiTailwindcss /> }
            ]
        },
        {
            category: 'Backend & Database',
            skills: [
                { name: 'Node.js', icon: <FaNodeJs /> },
                { name: 'Express.js', icon: <SiExpress /> },
                { name: 'MongoDB', icon: <SiMongodb /> },
                { name: 'MySQL', icon: <FaDatabase /> },
                { name: 'Supabase', icon: <SiFirebase /> }
            ]
        },
        {
            category: 'Tools & Technologies',
            skills: [
                { name: 'Git & GitHub', icon: <FaGitAlt /> },
                { name: 'Linux', icon: <FaDocker /> },
                { name: 'Figma', icon: <FaDatabase /> },
                { name: 'Prisma ORM', icon: <FaDatabase /> }
            ]
        }
    ];

    return (
        <section id="skills" className="section skills">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        Skills & <span className="gradient-text">Technologies</span>
                    </h2>
                    <p className="section-subtitle">
                        Technologies and tools I work with to bring ideas to life
                    </p>
                </div>

                <div className="skills-categories">
                    {skillCategories.map((category, categoryIndex) => (
                        <div key={categoryIndex} className="skill-category">
                            <h3 className="category-title">{category.category}</h3>
                            <div className="skills-grid">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex} className="skill-card glass-card">
                                        <div className="skill-icon">{skill.icon}</div>
                                        <div className="skill-info">
                                            <h4 className="skill-name">{skill.name}</h4>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
