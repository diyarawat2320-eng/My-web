'use client';

import Link from 'next/link';
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/Animations';

const whyItems = [
    'Cybersecurity-first engineering culture',
    'Opportunity to work with AI, Web3 and modern technologies',
    'Startup-driven environment with real-world impact',
    'Collaborative team structure',
    'Continuous learning and skill development',
    'Flexible and innovation-focused workflow',
];

const cultureItems = [
    { icon: '🧠', text: 'Problem-solving Mindset' },
    { icon: '🚀', text: 'Innovation-driven Development' },
    { icon: '📖', text: 'Knowledge Sharing' },
    { icon: '🎯', text: 'Ownership & Responsibility' },
    { icon: '⚡', text: 'Performance-focused Engineering' },
];

const jobs = [
    {
        icon: '🚀',
        title: 'Full Stack Developer',
        description: 'Build scalable web applications using modern frontend and backend technologies while following secure coding practices.',
        skills: ['React / Next.js', 'Backend Development', 'API Integration', 'Database Management'],
    },
    {
        icon: '🤖',
        title: 'AI / Machine Learning Engineer',
        description: 'Develop AI-powered systems including automation workflows, predictive models and intelligent applications.',
        skills: ['Python', 'Machine Learning Frameworks', 'AI Integrations', 'Data Science'],
    },
    {
        icon: '📱',
        title: 'Mobile App Developer',
        description: 'Build Android, iOS and cross-platform mobile applications with optimized performance.',
        skills: ['Flutter / React Native', 'Native Development', 'API Integration', 'UI/UX'],
    },
    {
        icon: '🔐',
        title: 'Cybersecurity Engineer',
        description: 'Implement security-first architecture, vulnerability testing and secure authentication systems.',
        skills: ['Security Architecture', 'Vulnerability Testing', 'Secure Coding', 'Authentication'],
    },
    {
        icon: '📈',
        title: 'Digital Growth & SEO Specialist',
        description: 'Work on technical SEO, lead generation strategies and performance marketing initiatives.',
        skills: ['Technical SEO', 'Lead Generation', 'Performance Marketing', 'Analytics'],
    },
];

const hiringSteps = [
    { num: '01', title: 'Submit your application or portfolio' },
    { num: '02', title: 'Technical discussion' },
    { num: '03', title: 'Collaboration discussion' },
    { num: '04', title: 'Project onboarding' },
];

export default function CareersPage() {
    return (
        <>
            {/* HERO */}
            <section className="page-hero">
                <div className="container">
                    <FadeUp>
                        <span className="section-label">Join Our Team</span>
                        <h1>
                            Join the Future of{' '}
                            <span className="gradient-text">Secure Digital Innovation</span>
                        </h1>
                        <p>
                            At AdhritVerse, we are building the future of secure digital engineering by combining
                            cybersecurity-first development, AI innovation, blockchain technology and growth-focused
                            systems. We are always looking for passionate engineers, designers and innovators who
                            want to work on cutting-edge technology projects.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* WHY WORK WITH US */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Why AdhritVerse</span>
                            <h2>Build, Learn and Innovate with a Modern Engineering Team</h2>
                        </div>
                    </FadeUp>

                    <StaggerContainer className="grid-3" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        {whyItems.map((item, i) => (
                            <StaggerItem key={i}>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span className="benefit-text">{item}</span>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* WORK CULTURE */}
            <section className="section">
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Our Culture</span>
                            <h2>Engineering Excellence with a Growth Mindset</h2>
                            <p className="section-description">
                                At AdhritVerse, we believe great technology comes from collaboration, experimentation
                                and continuous improvement.
                            </p>
                        </div>
                    </FadeUp>

                    <StaggerContainer className="benefits-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        {cultureItems.map((item, i) => (
                            <StaggerItem key={i}>
                                <div className="benefit-item">
                                    <span className="benefit-icon">{item.icon}</span>
                                    <span className="benefit-text">{item.text}</span>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* OPEN POSITIONS */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Open Positions</span>
                            <h2>Current Opportunities</h2>
                        </div>
                    </FadeUp>

                    <StaggerContainer className="grid-3">
                        {jobs.map((job, i) => (
                            <StaggerItem key={i}>
                                <div className="job-card">
                                    <div className="job-icon">{job.icon}</div>
                                    <h3>{job.title}</h3>
                                    <p>{job.description}</p>
                                    <div className="job-skills">
                                        {job.skills.map((skill, j) => (
                                            <span key={j} className="job-skill">{skill}</span>
                                        ))}
                                    </div>
                                    <a href="mailto:careers@adhritverse.com" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                                        Apply Now
                                    </a>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* COLLABORATION */}
            <section className="section">
                <div className="container">
                    <FadeUp>
                        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
                            <span className="section-label">Open for Collaborations</span>
                            <h2 style={{ marginBottom: '20px' }}>Don&apos;t See a Matching Role?</h2>
                            <p style={{ fontSize: '1.1rem' }}>
                                Even if no positions match your profile, we are always open to connecting with
                                talented developers, designers, AI engineers and innovators interested in building
                                impactful technology solutions.
                            </p>
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* APPLICATION PROCESS */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">How to Apply</span>
                            <h2>Simple & Transparent Hiring Process</h2>
                        </div>
                    </FadeUp>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '20px',
                        maxWidth: '900px',
                        margin: '0 auto'
                    }}>
                        {hiringSteps.map((step, i) => (
                            <FadeUp key={i} delay={i * 0.1}>
                                <div className="glass-card" style={{ textAlign: 'center', padding: '28px' }}>
                                    <div style={{
                                        fontSize: '1.5rem',
                                        fontWeight: 800,
                                        background: 'var(--gradient-text)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        marginBottom: '10px',
                                    }}>
                                        {step.num}
                                    </div>
                                    <h4 style={{ fontSize: '0.95rem' }}>{step.title}</h4>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <FadeUp>
                            <h2>Ready to Join Our Team?</h2>
                            <p>Send your resume or portfolio to start the conversation.</p>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <a href="mailto:careers@adhritverse.com" className="btn btn-primary">
                                📧 careers@adhritverse.com
                            </a>
                        </FadeUp>
                    </div>
                </div>
            </section>
        </>
    );
}
