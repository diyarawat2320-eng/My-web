'use client';

import Link from 'next/link';
import { FadeUp, StaggerContainer, StaggerItem, SlideInLeft, SlideInRight } from '@/components/Animations';

const teamMembers = [
    { name: 'Alex Morgan', role: 'Lead Full Stack Engineer', initials: 'AM', color: 'linear-gradient(135deg, #6c5ce7, #a29bfe)' },
    { name: 'Daniel Carter', role: 'AI & Machine Learning Engineer', initials: 'DC', color: 'linear-gradient(135deg, #00cec9, #00b894)' },
    { name: 'Sophia Williams', role: 'Mobile Application Developer', initials: 'SW', color: 'linear-gradient(135deg, #fd79a8, #e84393)' },
    { name: 'Ethan Brown', role: 'Blockchain & Web3 Engineer', initials: 'EB', color: 'linear-gradient(135deg, #fdcb6e, #e17055)' },
    { name: 'Olivia Taylor', role: 'Cybersecurity Specialist', initials: 'OT', color: 'linear-gradient(135deg, #0984e3, #6c5ce7)' },
    { name: 'Liam Johnson', role: 'Automation Engineer', initials: 'LJ', color: 'linear-gradient(135deg, #00b894, #55efc4)' },
    { name: 'Emma Davis', role: 'SEO & Growth Strategist', initials: 'ED', color: 'linear-gradient(135deg, #e17055, #d63031)' },
    { name: 'Noah Anderson', role: 'UI/UX Engineer', initials: 'NA', color: 'linear-gradient(135deg, #a29bfe, #74b9ff)' },
];

const capabilities = [
    'Digital Product Engineering',
    'Mobile Application Development',
    'AI & Automation Systems',
    'Blockchain & Web3 Solutions',
    'Cybersecurity Engineering',
    'Data Science & Analytics',
    'Growth Engineering & SEO',
    'Automation & Integrations',
];

const coreValues = [
    { icon: '🔐', text: 'Security-first Architecture' },
    { icon: '🏗️', text: 'Scalable Backend Systems' },
    { icon: '⚡', text: 'Performance Optimization' },
    { icon: '🤖', text: 'AI-driven Innovation' },
    { icon: '📈', text: 'Growth-focused Execution' },
];

export default function AboutPage() {
    return (
        <>
            {/* HERO */}
            <section className="page-hero">
                <div className="container">
                    <FadeUp>
                        <span className="section-label">About AdhritVerse</span>
                        <h1>
                            Engineering{' '}
                            <span className="gradient-text">Secure, Intelligent & Scalable</span> Digital Solutions
                        </h1>
                        <p>
                            AdhritVerse is a cybersecurity-first digital engineering agency specializing in
                            building modern web platforms, AI-powered systems, blockchain applications and
                            growth-focused digital solutions for startups, founders and businesses. We combine
                            advanced engineering, intelligent automation and secure architecture to help
                            organizations innovate faster.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* WHO WE ARE */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                            <span className="section-label">Who We Are</span>
                            <h2 style={{ marginBottom: '20px' }}>An Engineering-Driven Digital Innovation Team</h2>
                            <p style={{ fontSize: '1.1rem' }}>
                                AdhritVerse is powered by a multidisciplinary team of engineers, developers and
                                growth strategists working together to deliver secure and scalable digital products.
                                Our expertise spans web engineering, AI systems, mobile applications, cybersecurity,
                                blockchain technology, automation and digital growth engineering.
                            </p>
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* FOUNDER & CEO */}
            <section className="section">
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Leadership</span>
                            <h2>Founder & CEO</h2>
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.1}>
                        <div className="founder-section">
                            <div className="founder-avatar">
                                <div className="founder-avatar-placeholder">HJ</div>
                            </div>
                            <div className="founder-info">
                                <h3>Hritik Jaiswal</h3>
                                <span className="title">Founder & CEO — AdhritVerse</span>
                                <p>
                                    Hritik Jaiswal leads AdhritVerse with a strong focus on cybersecurity-first
                                    engineering, AI innovation and scalable product development. With expertise in
                                    secure coding practices, full-stack development, AI-based systems and blockchain
                                    technologies, he drives the vision of building future-ready digital solutions.
                                </p>
                                <p style={{ marginTop: '16px' }}>
                                    Under his leadership, AdhritVerse emphasizes innovation, technical excellence
                                    and secure engineering principles to help startups and businesses build reliable
                                    and high-performance technology products.
                                </p>
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* OUR APPROACH */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Our Approach</span>
                            <h2>Engineering with Security at the Core</h2>
                            <p className="section-description">
                                Unlike traditional agencies that focus only on design or marketing, AdhritVerse
                                integrates cybersecurity practices into every stage of development.
                            </p>
                        </div>
                    </FadeUp>

                    <StaggerContainer className="benefits-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        {coreValues.map((value, i) => (
                            <StaggerItem key={i}>
                                <div className="benefit-item">
                                    <span className="benefit-icon">{value.icon}</span>
                                    <span className="benefit-text">{value.text}</span>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* WHAT WE DO */}
            <section className="section">
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Capabilities</span>
                            <h2>Building Future-Ready Digital Products</h2>
                        </div>
                    </FadeUp>

                    <StaggerContainer style={{
                        display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center',
                        maxWidth: '900px', margin: '0 auto'
                    }}>
                        {capabilities.map((cap, i) => (
                            <StaggerItem key={i}>
                                <div style={{
                                    padding: '14px 28px',
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '14px',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    color: 'var(--text-secondary)',
                                    backdropFilter: 'blur(10px)',
                                    transition: 'all 0.3s ease',
                                    cursor: 'default',
                                }}>
                                    {cap}
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* TEAM */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Our Team</span>
                            <h2>Meet Our Engineering & Innovation Team</h2>
                            <p className="section-description">
                                AdhritVerse is supported by a collaborative team of 10+ professionals delivering
                                expertise across multiple technology domains.
                            </p>
                        </div>
                    </FadeUp>

                    <StaggerContainer className="team-grid">
                        {teamMembers.map((member, i) => (
                            <StaggerItem key={i}>
                                <div className="team-card">
                                    <div className="team-avatar" style={{ background: member.color }}>
                                        {member.initials}
                                    </div>
                                    <h4>{member.name}</h4>
                                    <span className="role">{member.role}</span>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* MISSION & VISION */}
            <section className="section">
                <div className="container">
                    <div className="grid-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <SlideInLeft>
                            <div className="glass-card" style={{ height: '100%' }}>
                                <div className="card-icon">🎯</div>
                                <h3 style={{ marginBottom: '16px' }}>Our Mission</h3>
                                <p>
                                    To empower startups and businesses by delivering secure, scalable and intelligent
                                    digital solutions through advanced engineering and innovation.
                                </p>
                            </div>
                        </SlideInLeft>
                        <SlideInRight>
                            <div className="glass-card" style={{ height: '100%' }}>
                                <div className="card-icon">🔭</div>
                                <h3 style={{ marginBottom: '16px' }}>Our Vision</h3>
                                <p>
                                    To become a globally trusted digital engineering partner known for
                                    cybersecurity-first development and innovation-driven execution.
                                </p>
                            </div>
                        </SlideInRight>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <FadeUp>
                            <h2>Partner with a Team Focused on Secure Innovation</h2>
                            <p>Let&apos;s build something incredible together.</p>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <Link href="/contact" className="btn btn-primary">
                                👉 Start Your Project Today
                            </Link>
                        </FadeUp>
                    </div>
                </div>
            </section>
        </>
    );
}
