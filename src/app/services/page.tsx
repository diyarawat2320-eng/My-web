'use client';

import Link from 'next/link';
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/Animations';

const services = [
    {
        id: 'product-engineering',
        icon: '🚀',
        title: 'Build Scalable Digital Platforms with Secure Engineering',
        description: 'We design and develop high-performance digital products tailored for startups and modern businesses. From custom web applications to enterprise systems, our engineering approach focuses on scalability, security and long-term maintainability.',
        items: ['Custom Web Applications', 'SaaS Platform Development', 'Startup MVP Development', 'Full-stack Development', 'API Development & Integration', 'Backend Architecture', 'Admin Dashboards', 'Enterprise Systems'],
        cta: 'Discuss Your Product Idea',
    },
    {
        id: 'mobile',
        icon: '📱',
        title: 'High-Performance Mobile Applications Built for Scale',
        description: 'We build modern mobile applications for Android, iOS and cross-platform environments, ensuring seamless performance, secure backend connectivity and optimized user experience.',
        items: ['Android App Development', 'iOS App Development', 'Cross-platform Mobile Apps', 'Mobile UI/UX Engineering', 'Backend Integration', 'App Performance Optimization'],
        cta: 'Start Mobile App Project',
    },
    {
        id: 'ai-ml',
        icon: '🤖',
        title: 'AI-Powered Systems Designed for Automation & Intelligence',
        description: 'Integrate artificial intelligence into your products to enhance automation, personalization and decision-making. Our AI engineering services include intelligent automation workflows, AI chatbots and advanced machine learning solutions.',
        items: ['AI-powered Applications', 'AI Chatbots', 'LLM Integration', 'Predictive Analytics', 'Recommendation Systems', 'AI Automation'],
        cta: 'Explore AI Solutions',
    },
    {
        id: 'blockchain',
        icon: '⛓️',
        title: 'Build Decentralized Solutions with Secure Blockchain Architecture',
        description: 'We develop blockchain-based applications designed for transparency, decentralization and security. From smart contracts to full Web3 platforms, our solutions support next-generation digital ecosystems.',
        items: ['Smart Contract Development', 'dApp Development', 'NFT Platforms', 'Web3 Integration', 'Blockchain Consulting'],
        cta: 'Start Blockchain Project',
    },
    {
        id: 'cybersecurity',
        icon: '🔐',
        title: 'Security-First Engineering for Modern Digital Products',
        description: 'Security is integrated into every stage of development. We implement secure coding practices, authentication systems and vulnerability testing to ensure your product is protected against modern threats.',
        items: ['Security-first Architecture', 'Vulnerability Testing', 'Secure Coding Practices', 'Authentication Systems', 'API Security', 'Security Audits'],
        cta: 'Secure Your Product',
    },
    {
        id: 'data',
        icon: '📊',
        title: 'Turn Data into Actionable Insights',
        description: 'Our data engineering solutions help businesses analyze data effectively using dashboards, business intelligence tools and predictive modeling systems.',
        items: ['Data Dashboards', 'Business Intelligence', 'Data Visualization', 'Auto EDA Systems', 'Predictive Modeling'],
        cta: 'Build Data Solutions',
    },
    {
        id: 'growth',
        icon: '📈',
        title: 'Engineering Growth Systems — Not Just Marketing',
        description: 'We combine technical SEO, conversion optimization and automated lead generation systems to help businesses achieve measurable growth.',
        items: ['Technical SEO Optimization', 'On-page SEO', 'Website Speed Optimization', 'Keyword Strategy', 'Lead Generation Funnels', 'Landing Page Optimization', 'Performance Marketing', 'Content Strategy'],
        cta: 'Grow Your Business',
    },
    {
        id: 'automation',
        icon: '⚙️',
        title: 'Automate Processes and Integrate Systems',
        description: 'Build efficient workflows using automation systems, API integrations and CRM solutions designed to streamline operations.',
        items: ['Workflow Automation', 'CRM Integration', 'Internal Dashboards', 'API Integrations'],
        cta: 'Coming Soon',
        comingSoon: true,
    },
    {
        id: 'consulting',
        icon: '💼',
        title: 'Technology Strategy for Startups and Growing Businesses',
        description: 'We provide expert consulting on product architecture, technology stack planning, AI strategy and growth-focused engineering solutions.',
        items: ['Product Architecture Consulting', 'Tech Stack Planning', 'Growth Strategy Consulting', 'AI Strategy Consulting'],
        cta: 'Book Consultation',
    },
    {
        id: 'maintenance',
        icon: '🔄',
        title: 'Continuous Optimization and Long-Term Support',
        description: 'Ensure your digital products remain secure, optimized and scalable with ongoing maintenance and growth services.',
        items: ['Website Maintenance', 'App Maintenance', 'Security Monitoring', 'SEO Monitoring', 'Continuous Optimization'],
        cta: 'Learn About Retainers',
    },
];

export default function ServicesPage() {
    return (
        <>
            {/* HERO */}
            <section className="page-hero">
                <div className="container">
                    <FadeUp>
                        <span className="section-label">Our Services</span>
                        <h1>
                            Advanced Digital Engineering Services for{' '}
                            <span className="gradient-text">Secure, Scalable & Intelligent Products</span>
                        </h1>
                        <p>
                            AdhritVerse provides end-to-end digital engineering solutions combining
                            cybersecurity-first development, AI-powered innovation, blockchain technologies
                            and growth-focused systems. Our services are designed to help startups, businesses
                            and technology teams build modern digital products that are secure, scalable and future-ready.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* SERVICES */}
            {services.map((service, index) => (
                <section
                    key={service.id}
                    id={service.id}
                    className="section"
                    style={{ background: index % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-secondary)' }}
                >
                    <div className="container">
                        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                            <FadeUp>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                                    <span style={{ fontSize: '2.5rem' }}>{service.icon}</span>
                                    <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>{service.title}</h2>
                                </div>
                            </FadeUp>

                            <FadeUp delay={0.1}>
                                <p style={{ fontSize: '1.1rem', marginBottom: '32px' }}>{service.description}</p>
                            </FadeUp>

                            <StaggerContainer style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '32px' }}>
                                {service.items.map((item, i) => (
                                    <StaggerItem key={i}>
                                        <span style={{
                                            padding: '10px 20px',
                                            background: 'var(--bg-card)',
                                            border: '1px solid var(--border-color)',
                                            borderRadius: '12px',
                                            fontSize: '0.9rem',
                                            color: 'var(--text-secondary)',
                                            display: 'inline-block',
                                            backdropFilter: 'blur(10px)',
                                        }}>
                                            {item}
                                        </span>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>

                            <FadeUp delay={0.2}>
                                {!service.comingSoon ? (
                                    <Link href="/contact" className="btn btn-primary" style={{ display: 'inline-flex' }}>
                                        {service.cta} →
                                    </Link>
                                ) : (
                                    <span className="btn btn-secondary" style={{ opacity: 0.6, cursor: 'default' }}>
                                        {service.cta}
                                    </span>
                                )}
                            </FadeUp>
                        </div>
                    </div>
                </section>
            ))}

            {/* FINAL CTA */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <FadeUp>
                            <h2>Ready to Build Secure & Intelligent Digital Products?</h2>
                            <p>Start Your Project with AdhritVerse Today.</p>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <Link href="/contact" className="btn btn-primary">
                                🚀 Start Your Project
                            </Link>
                        </FadeUp>
                    </div>
                </div>
            </section>
        </>
    );
}
