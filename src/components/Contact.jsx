import { useState } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [formStatus, setFormStatus] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            setFormStatus('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setFormStatus('Please enter a valid email address');
            return;
        }

        // Here you would typically send the form data to a backend or email service
        // For now, we'll just show a success message
        setFormStatus('Message sent successfully! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', message: '' });

        // Clear status after 5 seconds
        setTimeout(() => setFormStatus(''), 5000);
    };

    const socialLinks = [
        { icon: <FaGithub />, url: 'https://github.com/sneha31-debug', label: 'GitHub' },
        { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/sneha-chepurwar-754892325/', label: 'LinkedIn' },
        { icon: <FaTwitter />, url: 'https://leetcode.com/u/sneha_chepurwar/', label: 'LeetCode' },
        { icon: <FaEnvelope />, url: 'mailto:sneha.chepurwar@adypu.edu.in', label: 'Email' }
    ];

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        Get In <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="section-subtitle">
                        Have a question or want to work together? Feel free to reach out!
                    </p>
                </div>

                <div className="contact-content">
                    <div className="contact-info">
                        <h3 className="contact-info-title">Let's Connect</h3>
                        <p className="contact-info-text">
                            I'm always open to discussing new projects, creative ideas, or opportunities
                            to be part of your vision. Whether you have a question or just want to say hi,
                            I'll try my best to get back to you!
                        </p>

                        <div className="contact-social">
                            {socialLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-social-link glass-card"
                                    aria-label={link.label}
                                >
                                    {link.icon}
                                    <span>{link.label}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <form className="contact-form glass-card" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name" className="form-label">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Your name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="your.email@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message" className="form-label">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className="form-input form-textarea"
                                placeholder="Your message..."
                                rows="5"
                            />
                        </div>

                        {formStatus && (
                            <div className={`form-status ${formStatus.includes('success') ? 'success' : 'error'}`}>
                                {formStatus}
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary form-submit">
                            <FaPaperPlane />
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
