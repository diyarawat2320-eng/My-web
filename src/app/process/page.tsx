'use client';

import Link from 'next/link';
import { FadeUp, StaggerContainer, StaggerItem, SlideInLeft } from '@/components/Animations';

const steps = [
    {
        num: '01',
        title: 'Discovery & Technical Research',
        description: 'We begin by understanding your goals, technical requirements and business challenges. This stage includes market analysis, technical feasibility evaluation and defining clear project objectives.',
        activities: ['Requirement gathering', 'Technical consultation', 'Competitor analysis', 'Technology evaluation', 'Security risk identification'],
    },
    {
        num: '02',
        title: 'Architecture Planning & Strategy',
        description: 'Before development begins, we design a robust system architecture ensuring scalability, performance and security from day one.',
        activities: ['Backend architecture design', 'API planning', 'Database structure', 'Security-first system design', 'Technology stack selection'],
    },
    {
        num: '03',
        title: 'Secure Development & Engineering',
        description: 'Our team develops your solution using modern frameworks and secure coding practices. Development follows modular architecture enabling future scalability and easy updates.',
        activities: ['Full-stack development', 'AI integration', 'Mobile/web engineering', 'Blockchain integration', 'Continuous code testing'],
    },
    {
        num: '04',
        title: 'Testing, Security Audit & Optimization',
        description: 'Every project undergoes thorough testing and security validation to ensure reliability and protection against vulnerabilities.',
        activities: ['Functional testing', 'Performance testing', 'Vulnerability testing', 'Security audits', 'Speed & scalability optimization'],
    },
    {
        num: '05',
        title: 'Deployment & Launch',
        description: 'We deploy your application using best practices ensuring smooth launch, stable performance and reliable infrastructure.',
        activities: ['Cloud deployment', 'CI/CD pipelines', 'Performance monitoring', 'Production readiness checks'],
    },
    {
        num: '06',
        title: 'Growth, Automation & Continuous Improvement',
        description: 'After launch, we help businesses scale through growth engineering strategies, AI automation and performance optimization.',
        activities: ['Technical SEO optimization', 'Lead generation integration', 'Performance tracking', 'Continuous improvement cycles'],
    },
];

const benefits = [
    { icon: '🔐', text: 'Security-first Development' },
    { icon: '📋', text: 'Predictable Project Delivery' },
    { icon: '💬', text: 'Transparent Communication' },
    { icon: '🏗️', text: 'Scalable Architecture' },
    { icon: '🤝', text: 'Long-term Support' },
];

export default function ProcessPage() {
    return (
        <>
            {/* HERO */}
            <section className="page-hero">
                <div className="container">
                    <FadeUp>
                        <span className="section-label">Our Process</span>
                        <h1>
                            Our Secure Engineering Process —{' '}
                            <span className="gradient-text">From Idea to Scalable Digital Product</span>
                        </h1>
                        <p>
                            At AdhritVerse, we follow a structured, cybersecurity-first engineering workflow
                            designed to ensure every digital product is secure, scalable and built for long-term
                            growth. Our proven process combines strategic planning, modern development practices
                            and continuous optimization to deliver reliable results.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* WHY PROCESS MATTERS */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                            <span className="section-label">Why Process Matters</span>
                            <h2 style={{ marginBottom: '20px' }}>A Clear Process Builds Better Products</h2>
                            <p style={{ fontSize: '1.1rem', marginBottom: '32px' }}>
                                Successful digital products require more than coding — they need structured planning,
                                secure architecture and continuous refinement. Our engineering methodology ensures
                                transparency, predictable delivery timelines and high-quality technical outcomes.
                            </p>
                        </div>
                    </FadeUp>

                    <StaggerContainer className="grid-4" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        {[
                            { icon: '💬', text: 'Clear communication & milestones' },
                            { icon: '🔐', text: 'Secure development practices' },
                            { icon: '🏗️', text: 'Scalable architecture planning' },
                            { icon: '⚡', text: 'Performance-focused execution' },
                        ].map((item, i) => (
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

            {/* PROCESS STEPS */}
            <section className="section">
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Step by Step</span>
                            <h2>Our Engineering Workflow</h2>
                        </div>
                    </FadeUp>

                    <div className="process-steps">
                        {steps.map((step, i) => (
                            <SlideInLeft key={i} delay={i * 0.1}>
                                <div className="process-step">
                                    <div className="step-number">{step.num}</div>
                                    <div className="step-content">
                                        <h3>{step.title}</h3>
                                        <p>{step.description}</p>
                                        <ul>
                                            {step.activities.map((activity, j) => (
                                                <li key={j}>{activity}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </SlideInLeft>
                        ))}
                    </div>
                </div>
            </section>

            {/* TEAM COLLABORATION */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                            <span className="section-label">Team Collaboration</span>
                            <h2 style={{ marginBottom: '20px' }}>Multidisciplinary Engineering Expertise</h2>
                            <p>
                                AdhritVerse&apos;s team of 10+ specialists collaborates across engineering, AI development,
                                cybersecurity, blockchain technology and growth strategy to ensure every project
                                benefits from diverse technical expertise and innovation-driven thinking.
                            </p>
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* BENEFITS */}
            <section className="section">
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Benefits</span>
                            <h2>Benefits of Our Process</h2>
                        </div>
                    </FadeUp>

                    <StaggerContainer className="benefits-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        {benefits.map((benefit, i) => (
                            <StaggerItem key={i}>
                                <div className="benefit-item">
                                    <span className="benefit-icon">{benefit.icon}</span>
                                    <span className="benefit-text">{benefit.text}</span>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <FadeUp>
                            <h2>Start Building with a Structured Engineering Process</h2>
                            <p>Let us guide your project from concept to scalable digital product.</p>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <Link href="/contact" className="btn btn-primary">
                                👉 Schedule Your Consultation Today
                            </Link>
                        </FadeUp>
                    </div>
                </div>
            </section>
        </>
    );
}
