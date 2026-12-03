import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import userManagementImg from '../assets/projects/usermanagement.png';
import trawellImg from '../assets/projects/Trawell.jpg';
import starbucksImg from '../assets/projects/starbucks.jpg';
import calculatorImg from '../assets/projects/calculator project.png';

const Projects: React.FC = () => {
    const projects = [
        {
            title: "ElanSpecs — Full-Stack E-Commerce",
            desc: "Full-stack premium eyewear e-commerce application built with Node.js, Express.js, MongoDB, and Vanilla JS using MVCS architecture, JWT authentication, and Eraser.io/Figma planning.",
            tags: ["Node.js", "Express", "MongoDB", "MVCS", "JWT"],
            color: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
            github: "https://github.com/VishnuKR-Official/ElanSpecs-Ecommerce",
            live: "",
            image: ""
        },
        {
            title: "User Management & Admin Panel (RBAC)",
            desc: "Full-stack Express/MongoDB portal using MVC architecture featuring Role-Based Access Control, bcrypt session authentication, admin CRUD controls, user search, and cache-invalidation middleware.",
            tags: ["Node.js", "Express", "MongoDB", "MVC", "RBAC"],
            color: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            github: "https://github.com/VishnuKR-Official/UserManagementProject",
            live: "",
            image: userManagementImg
        },
        {
            title: "eyeBRO — MERN Architecture Learning Hub",
            desc: "Interactive 3D-animated JavaScript, Node.js, and MongoDB master cheatsheet featuring dynamic section theming, Web Audio API synthesized sound effects, and PWA offline support.",
            tags: ["JavaScript", "HTML5", "CSS3", "Web Audio API"],
            color: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
            github: "https://github.com/VishnuKR-Official/FullDomain-Theory-Learning-Material",
            live: "https://fulldomaintheorylearingmaterial.vercel.app/",
            image: ""
        },
        {
            title: "TraWell — Travel & Tourism Landing Page",
            desc: "Responsive holiday booking layout featuring modern Bootstrap 5 grid cards, itinerary sections, and destination showcases.",
            tags: ["HTML5", "CSS3", "Bootstrap 5", "Responsive"],
            color: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
            github: "https://github.com/VishnuKR-Official/Travel-website-landing-page",
            live: "https://vishnukr-official.github.io/Travel-website-landing-page/",
            image: trawellImg
        },
        {
            title: "Starbucks Responsive UI",
            desc: "Clean, responsive Starbucks Rewards landing page built with semantic HTML5, CSS3, and Bootstrap 5.",
            tags: ["HTML5", "CSS3", "Bootstrap 5", "UI"],
            color: "linear-gradient(135deg, #059669 0%, #065f46 100%)",
            github: "https://github.com/VishnuKR-Official/starbucks-responsive-clone",
            live: "https://vishnukr-official.github.io/starbucks-responsive-clone/",
            image: starbucksImg
        },
        {
            title: "Java Console Calculator (OOP)",
            desc: "Console-based calculator application built using Java, implementing core arithmetic operations and Object-Oriented Programming principles.",
            tags: ["Java", "OOP", "Console App"],
            color: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
            github: "https://github.com/VishnuKR-Official/Calculator-java",
            live: "",
            image: calculatorImg
        }
    ];

    return (
        <div className="fade-in container section">
            <h2 className="section-title">My <span>Projects</span></h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                {projects.map((project, index) => (
                    <div key={index} style={{
                        backgroundColor: 'var(--color-bg-secondary)',
                        borderRadius: '1rem',
                        overflow: 'hidden',
                        border: '1px solid rgba(255,255,255,0.05)',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        cursor: 'pointer'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-10px)';
                            e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.5)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        <div style={{
                            height: '200px',
                            background: project.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            backgroundImage: project.image ? `url(${project.image})` : undefined,
                            backgroundSize: 'cover',
                            backgroundPosition: 'top center'
                        }}>
                            {!project.image && (
                                <span style={{
                                    color: 'rgba(255,255,255,0.9)',
                                    fontSize: '1.25rem',
                                    fontWeight: 700,
                                    letterSpacing: '0.5px',
                                    padding: '0 1.5rem',
                                    textAlign: 'center',
                                    zIndex: 1
                                }}>
                                    {project.title}
                                </span>
                            )}
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, width: '100%', height: '100%',
                                background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 100%)'
                            }} />
                        </div>

                        <div style={{ padding: '2rem' }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                                {project.tags.map(tag => (
                                    <span key={tag} style={{
                                        fontSize: '0.75rem',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '20px',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        color: 'var(--color-text-muted)'
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                {project.desc}
                            </p>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href={project.github} target="_blank" rel="noopener noreferrer" style={{
                                    flex: 1,
                                    padding: '0.75rem',
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    color: 'white',
                                    borderRadius: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    fontWeight: 600
                                }}>
                                    <Github size={18} /> Code
                                </a>
                                {project.live && (
                                    <a href={project.live} target="_blank" rel="noopener noreferrer" style={{
                                        flex: 1,
                                        padding: '0.75rem',
                                        backgroundColor: 'var(--color-primary)',
                                        color: 'white',
                                        borderRadius: '0.5rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem',
                                        fontWeight: 600
                                    }}>
                                        <ExternalLink size={18} /> Live
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
