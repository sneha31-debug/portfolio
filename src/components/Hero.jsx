import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="hero-gradient"></div>
                <div className="floating-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                </div>
            </div>

            <div className="container hero-container">
                <div className="hero-content animate-fade-in">
                    <div className="hero-greeting">
                        <span className="wave">👋</span> Hello, I'm
                    </div>
                    <h1 className="hero-title">
                        <span className="gradient-text">Sneha Chepurwar</span>
                    </h1>
                    <h2 className="hero-subtitle">
                        Full-Stack Developer | AI ML Enthusiast
                    </h2>
                    <p className="hero-description">
                        Skilled in frontend and backend technologies including React, Node.js, and MySQL.
                        Passionate about creating scalable solutions and bringing ideas to life through clean code and innovative design.
                    </p>

                    <div className="hero-cta">
                        <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
                            View My Work
                        </button>
                        <button onClick={() => scrollToSection('contact')} className="btn btn-outline">
                            Get In Touch
                        </button>
                    </div>

                    <div className="hero-social">
                        <a href="https://github.com/sneha31-debug" target="_blank" rel="noopener noreferrer" className="social-link">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/sneha-chepurwar-754892325/" target="_blank" rel="noopener noreferrer" className="social-link">
                            <FaLinkedin />
                        </a>
                        <a href="mailto:sneha.chepurwar@adypu.edu.in" className="social-link">
                            <FaEnvelope />
                        </a>
                    </div>
                </div>

                <div className="scroll-indicator" onClick={() => scrollToSection('about')}>
                    <FaArrowDown className="animate-float" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
