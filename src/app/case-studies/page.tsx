'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/Animations';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
    'All',
    'Digital Product Engineering',
    'AI & Machine Learning',
    'Blockchain & Web3',
    'Cybersecurity Solutions',
    'Mobile Applications',
    'Data & Analytics',
    'Growth Engineering',
];

const caseStudies = [
    {
        id: 'ashielder',
        title: 'Ashielder — Secure Digital Platform',
        category: 'Cybersecurity Solutions',
        description: 'A security-focused digital solution designed to provide scalable architecture combined with modern user experience and cybersecurity-first development practices.',
        tech: ['React', 'Next.js', 'Node.js', 'Secure API'],
        color: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
        icon: '🔐',
        challenge: 'Building a secure and scalable system capable of handling complex workflows while maintaining strong protection against vulnerabilities.',
        results: ['Improved system scalability', 'Enhanced user experience', 'Security-first architecture', 'High-performance delivery'],
    },
    {
        id: 'farmify',
        title: 'Farmify — Digital Agriculture Platform',
        category: 'Digital Product Engineering',
        description: 'A modern web platform designed to simplify agricultural workflows using digital automation and intuitive design.',
        tech: ['React', 'Node.js', 'MongoDB', 'REST API'],
        color: 'linear-gradient(135deg, #00b894, #00cec9)',
        icon: '🌱',
        challenge: 'Building a user-friendly platform capable of managing real-time workflows while ensuring scalability and data efficiency.',
        results: ['Improved operational efficiency', 'Scalable architecture', 'Enhanced user engagement'],
    },
    {
        id: 'jewellery-ecommerce',
        title: 'Jewellery E-Commerce Platform',
        category: 'Digital Product Engineering',
        description: 'Custom-built e-commerce platform designed for performance, scalability and seamless user experience.',
        tech: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
        color: 'linear-gradient(135deg, #fdcb6e, #e17055)',
        icon: '💎',
        challenge: 'Creating a high-performance e-commerce experience with secure payment integration and responsive design.',
        results: ['Responsive UI', 'Secure payment integration', 'Performance optimization'],
    },
    {
        id: 'intelvia',
        title: 'Intelvia — AI/Data Platform',
        category: 'AI & Machine Learning',
        description: 'AI-driven platform integrating data analysis and automation to improve decision-making for businesses.',
        tech: ['Python', 'TensorFlow', 'React', 'FastAPI'],
        color: 'linear-gradient(135deg, #a29bfe, #fd79a8)',
        icon: '🤖',
        challenge: 'Integrating complex AI models with a user-friendly interface for real-time data analysis.',
        results: ['Automated data analysis', 'Improved decision-making', 'Real-time insights'],
    },
    {
        id: 'defi-platform',
        title: 'DeFi Trading Platform',
        category: 'Blockchain & Web3',
        description: 'Decentralized finance platform with smart contract integration, token swapping, and liquidity pool management.',
        tech: ['Solidity', 'Ethers.js', 'React', 'Hardhat'],
        color: 'linear-gradient(135deg, #e17055, #d63031)',
        icon: '⛓️',
        challenge: 'Building a secure, gas-efficient DeFi platform with intuitive user flow and smart contract auditing.',
        results: ['Secure smart contracts', 'Gas-optimized transactions', 'Intuitive trading interface'],
    },
    {
        id: 'health-analytics',
        title: 'Health Analytics Dashboard',
        category: 'Data & Analytics',
        description: 'Comprehensive healthcare data analytics platform providing real-time insights and predictive modeling.',
        tech: ['Python', 'D3.js', 'PostgreSQL', 'Docker'],
        color: 'linear-gradient(135deg, #00cec9, #0984e3)',
        icon: '📊',
        challenge: 'Processing large healthcare datasets while maintaining HIPAA compliance and real-time visualization.',
        results: ['Real-time dashboards', 'Predictive analytics', 'Compliance-ready architecture'],
    },
];

export default function CaseStudiesPage() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [expandedCase, setExpandedCase] = useState<string | null>(null);

    const filtered = activeFilter === 'All'
        ? caseStudies
        : caseStudies.filter(c => c.category === activeFilter);

    return (
        <>
            {/* HERO */}
            <section className="page-hero">
                <div className="container">
                    <FadeUp>
                        <span className="section-label">Our Work</span>
                        <h1>
                            Real Engineering Projects.{' '}
                            <span className="gradient-text">Real Results. Proven Solutions.</span>
                        </h1>
                        <p>
                            At AdhritVerse, we focus on delivering secure, scalable and intelligent digital
                            solutions tailored to real-world challenges. Our case studies demonstrate how
                            cybersecurity-first engineering, AI innovation, blockchain technology and growth-focused
                            strategies come together to solve complex problems for startups and modern businesses.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* FILTERS */}
            <section style={{ paddingBottom: '20px' }}>
                <div className="container">
                    <FadeUp>
                        <div className="filter-tabs">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`filter-tab ${activeFilter === cat ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* CASE STUDY GRID */}
            <section className="section" style={{ paddingTop: '20px' }}>
                <div className="container">
                    <div className="grid-3">
                        <AnimatePresence mode="wait">
                            {filtered.map((cs) => (
                                <motion.div
                                    key={cs.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <div className="case-study-card">
                                        <div className="case-study-image" style={{ background: cs.color }}>
                                            <div className="placeholder-img">{cs.icon}</div>
                                        </div>
                                        <div className="case-study-body">
                                            <span className="case-study-category">{cs.category}</span>
                                            <h3>{cs.title}</h3>
                                            <p>{cs.description}</p>
                                            <div className="tech-tags">
                                                {cs.tech.map((t, i) => (
                                                    <span key={i} className="tech-tag">{t}</span>
                                                ))}
                                            </div>
                                            <button
                                                className="btn btn-ghost"
                                                onClick={() => setExpandedCase(expandedCase === cs.id ? null : cs.id)}
                                                style={{ fontSize: '0.9rem' }}
                                            >
                                                {expandedCase === cs.id ? 'Hide Details ↑' : 'View Case Study →'}
                                            </button>

                                            <AnimatePresence>
                                                {expandedCase === cs.id && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                        style={{ overflow: 'hidden', marginTop: '16px' }}
                                                    >
                                                        <div style={{
                                                            padding: '20px',
                                                            background: 'var(--bg-glass)',
                                                            borderRadius: '12px',
                                                            border: '1px solid var(--border-color)',
                                                        }}>
                                                            <h4 style={{ fontSize: '1rem', marginBottom: '8px', color: 'var(--accent-secondary)' }}>
                                                                Challenge
                                                            </h4>
                                                            <p style={{ fontSize: '0.9rem', marginBottom: '16px' }}>{cs.challenge}</p>
                                                            <h4 style={{ fontSize: '1rem', marginBottom: '8px', color: 'var(--accent-cyan)' }}>
                                                                Results & Impact
                                                            </h4>
                                                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                                {cs.results.map((r, i) => (
                                                                    <li key={i} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                                                        ✅ {r}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* WHY OUR APPROACH */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">Our Methodology</span>
                            <h2>Engineering Solutions Built for Performance, Security and Growth</h2>
                            <p className="section-description">
                                Our case studies highlight a consistent engineering methodology combining
                                cybersecurity-first development, AI-powered innovation, modern full-stack
                                architecture and scalable infrastructure design.
                            </p>
                        </div>
                    </FadeUp>

                    <StaggerContainer className="grid-4">
                        {[
                            { icon: '🔐', text: 'Cybersecurity-first Development' },
                            { icon: '🤖', text: 'AI-powered Innovation' },
                            { icon: '🏗️', text: 'Modern Full-stack Architecture' },
                            { icon: '📈', text: 'Scalable Infrastructure Design' },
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

            {/* CTA */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <FadeUp>
                            <h2>Ready to Build Your Next Digital Product?</h2>
                            <p>Partner with AdhritVerse to transform your vision into a secure and scalable solution.</p>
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
