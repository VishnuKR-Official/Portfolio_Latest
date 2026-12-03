import React from 'react';

const Skills: React.FC = () => {
    const skills = [
        {
            category: "Languages & Core", items: [
                { name: "JavaScript (ES6+)", level: 85 },
                { name: "TypeScript", level: 75 },
                { name: "C Language (Basics)", level: 75 },
                { name: "Java (OOP Basics)", level: 70 }
            ]
        },
        {
            category: "Frontend", items: [
                { name: "HTML5 & CSS3", level: 95 },
                { name: "React.js", level: 82 },
                { name: "Tailwind CSS", level: 85 },
                { name: "Bootstrap", level: 85 }
            ]
        },
        {
            category: "Backend & Databases", items: [
                { name: "Node.js & Express.js", level: 82 },
                { name: "MongoDB (Mongoose)", level: 80 },
                { name: "RESTful APIs / MVCS & MVC", level: 80 },
                { name: "JWT & RBAC Security", level: 78 }
            ]
        },
        {
            category: "Tools & Design", items: [
                { name: "Git / GitHub", level: 90 },
                { name: "Postman & VS Code", level: 90 },
                { name: "Figma & Eraser.io", level: 78 }
            ]
        }
    ];

    return (
        <div className="fade-in container section">
            <h2 className="section-title">My <span>Skills</span></h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                {skills.map((category, index) => (
                    <div key={index}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', borderBottom: '2px solid var(--color-primary)', display: 'inline-block', paddingBottom: '0.5rem' }}>
                            {category.category}
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {category.items.map((skill, idx) => (
                                <div key={idx}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span>{skill.name}</span>
                                        <span style={{ color: 'var(--color-primary)' }}>{skill.level}%</span>
                                    </div>
                                    <div style={{
                                        width: '100%',
                                        height: '8px',
                                        backgroundColor: 'rgba(255,255,255,0.1)',
                                        borderRadius: '4px',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{
                                            width: `${skill.level}%`,
                                            height: '100%',
                                            backgroundColor: 'var(--color-primary)',
                                            borderRadius: '4px',
                                            transition: 'width 1s ease-out'
                                        }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Skills;
