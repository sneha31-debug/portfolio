import { FaCode, FaLightbulb, FaRocket } from 'react-icons/fa';
import './About.css';

const About = () => {
    const highlights = [
        {
            icon: <FaCode />,
            title: 'Clean Code',
            description: 'Writing maintainable, scalable, and efficient code is my priority.'
        },
        {
            icon: <FaLightbulb />,
            title: 'Problem Solver',
            description: 'I love tackling complex challenges and finding creative solutions.'
        },
        {
            icon: <FaRocket />,
            title: 'Fast Learner',
            description: 'Always exploring new technologies and staying up-to-date with trends.'
        }
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="section-subtitle">
                        Get to know more about who I am and what I do
                    </p>
                </div>

                <div className="about-content">
                    <div className="about-text">
                        <p className="about-description">
                            I'm a passionate <strong>Full-Stack Developer</strong> pursuing Bachelor of Technology in AI ML
                            from Newton School of Technology (ADYPU), Pune. With strong foundations in Python and data structures & algorithms,
                            I specialize in building responsive, user-friendly interfaces and robust backend systems using React, Node.js, and MySQL.
                        </p>
                        <p className="about-description">
                            My journey in web development is driven by a passion for continuous learning and creating scalable solutions.
                            I've worked on diverse projects including event management platforms, job application systems, and data analysis tools,
                            always striving to apply web development concepts to real-world problems.
                        </p>
                        <p className="about-description">
                            Beyond coding, I'm an active member of the Astronomy Club and Performing Arts Club. I've also gained hands-on
                            experience with system-level development through Linux From Scratch (LFS) projects and participated in hackathons,
                            including Newton School's Nirmaan Hackathon where my team ranked in the Top 10.
                        </p>
                    </div>

                    <div className="about-highlights">
                        {highlights.map((highlight, index) => (
                            <div key={index} className="highlight-card glass-card">
                                <div className="highlight-icon">{highlight.icon}</div>
                                <h3 className="highlight-title">{highlight.title}</h3>
                                <p className="highlight-description">{highlight.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
