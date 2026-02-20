'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FadeUp, StaggerContainer, StaggerItem, SlideInLeft, SlideInRight } from '@/components/Animations';
import { motion } from 'framer-motion';

const serviceOptions = [
    'Digital Product Engineering',
    'Mobile App Development',
    'AI & Machine Learning',
    'Blockchain & Web3',
    'Cybersecurity Engineering',
    'Data & Analytics',
    'Growth Engineering (SEO & Lead Generation)',
    'Automation & Integration',
    'Technical Consulting',
];

const whyItems = [
    { icon: '🔐', text: 'Cybersecurity-first Engineering' },
    { icon: '👥', text: 'Experienced AI, Web3 & Dev Team' },
    { icon: '🏗️', text: 'Scalable Architecture Design' },
    { icon: '📈', text: 'Growth-focused Execution' },
    { icon: '💬', text: 'Transparent Communication' },
];

const faqs = [
    { q: 'What industries do you work with?', a: 'We work with startups, SaaS companies, e-commerce businesses, healthcare, fintech, agriculture tech and various other industries requiring secure and scalable digital solutions.' },
    { q: 'Do you support startups and MVP development?', a: 'Yes! We specialize in helping startups build MVPs quickly using secure, scalable architecture that can grow with the business.' },
    { q: 'Can you handle AI or blockchain projects?', a: 'Absolutely. Our team includes dedicated AI/ML engineers and blockchain developers with experience in smart contracts, dApps, LLM integrations and predictive analytics.' },
    { q: 'Do you provide long-term support?', a: 'Yes, we offer maintenance retainers and continuous optimization services to ensure your digital products stay secure, updated and performing well.' },
];

const contactDetails = [
    { icon: '📧', label: 'Email', value: 'hello@adhritverse.com', href: 'mailto:hello@adhritverse.com' },
    { icon: '💼', label: 'Careers', value: 'careers@adhritverse.com', href: 'mailto:careers@adhritverse.com' },
    { icon: '🌍', label: 'Location', value: 'Remote-first — Global Collaboration', href: '' },
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '', email: '', company: '', service: '', budget: '', timeline: '', message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In production, connect to an API route or email service
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setFormData({ name: '', email: '', company: '', service: '', budget: '', timeline: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <>
            {/* HERO */}
            <section className="page-hero">
                <div className="container">
                    <FadeUp>
                        <span className="section-label">Get In Touch</span>
                        <h1>
                            Start Your{' '}
                            <span className="gradient-text">Secure Digital Project</span> Today
                        </h1>
                        <p>
                            Have an idea, project or technical challenge? The AdhritVerse team is ready to help
                            you build secure, scalable and intelligent digital solutions. Whether you need web
                            development, AI automation, blockchain integration, cybersecurity engineering or
                            growth-focused strategies — we are here to collaborate.
                        </p>
                    </FadeUp>
                </div>
            </section>

            {/* CONTACT FORM & DETAILS */}
            <section className="section">
                <div className="container">
                    <div className="grid-2" style={{ gap: '48px', alignItems: 'start' }}>
                        {/* FORM */}
                        <SlideInLeft>
                            <div className="glass-card" style={{ padding: '40px' }}>
                                <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Tell Us About Your Project</h2>
                                <p style={{ fontSize: '0.95rem', marginBottom: '32px' }}>
                                    Fill out the form and our team will get back to you within 24 hours.
                                </p>

                                {submitted && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            padding: '16px 24px',
                                            background: 'rgba(0, 184, 148, 0.15)',
                                            border: '1px solid rgba(0, 184, 148, 0.3)',
                                            borderRadius: '12px',
                                            marginBottom: '24px',
                                            color: '#00b894',
                                            fontWeight: 600,
                                        }}
                                    >
                                        ✅ Thank you! Your project request has been sent successfully.
                                    </motion.div>
                                )}

                                <form onSubmit={handleSubmit} className="contact-form" style={{ maxWidth: '100%' }}>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="name">Full Name *</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Your full name"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="email">Email Address *</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="you@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="company">Company Name (Optional)</label>
                                            <input
                                                type="text"
                                                id="company"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                placeholder="Your company"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="service">Service Required</label>
                                            <select
                                                id="service"
                                                name="service"
                                                value={formData.service}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select a service</option>
                                                {serviceOptions.map((opt, i) => (
                                                    <option key={i} value={opt}>{opt}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="budget">Project Budget Range (Optional)</label>
                                            <select
                                                id="budget"
                                                name="budget"
                                                value={formData.budget}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select budget range</option>
                                                <option value="under-5k">Under $5,000</option>
                                                <option value="5k-15k">$5,000 – $15,000</option>
                                                <option value="15k-50k">$15,000 – $50,000</option>
                                                <option value="50k-plus">$50,000+</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="timeline">Project Timeline (Optional)</label>
                                            <select
                                                id="timeline"
                                                name="timeline"
                                                value={formData.timeline}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select timeline</option>
                                                <option value="asap">As soon as possible</option>
                                                <option value="1-3months">1 – 3 months</option>
                                                <option value="3-6months">3 – 6 months</option>
                                                <option value="6plus">6+ months</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="message">Message / Project Description *</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            placeholder="Tell us about your project, goals and requirements..."
                                        ></textarea>
                                    </div>

                                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                        🚀 Send Project Request
                                    </button>
                                </form>
                            </div>
                        </SlideInLeft>

                        {/* SIDEBAR */}
                        <SlideInRight>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                {/* Contact Details */}
                                <div className="glass-card">
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Connect With Our Team</h3>
                                    {contactDetails.map((detail, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                                            <span style={{ fontSize: '1.3rem' }}>{detail.icon}</span>
                                            <div>
                                                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block' }}>{detail.label}</span>
                                                {detail.href ? (
                                                    <a href={detail.href} style={{ color: 'var(--accent-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' }}>
                                                        {detail.value}
                                                    </a>
                                                ) : (
                                                    <span style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>{detail.value}</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Why Work With Us */}
                                <div className="glass-card">
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Why Work With AdhritVerse?</h3>
                                    {whyItems.map((item, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                                            <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                                            <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{item.text}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Book Consultation */}
                                <div className="glass-card" style={{ textAlign: 'center' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Schedule a Strategy Call</h3>
                                    <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
                                        Prefer a direct discussion? Book a consultation session to discuss your project.
                                    </p>
                                    <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                                        📅 Book Consultation
                                    </button>
                                </div>
                            </div>
                        </SlideInRight>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <FadeUp>
                        <div className="section-header">
                            <span className="section-label">FAQ</span>
                            <h2>Common Questions</h2>
                        </div>
                    </FadeUp>

                    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                        {faqs.map((faq, i) => (
                            <FadeUp key={i} delay={i * 0.1}>
                                <div className="faq-item" style={openFaq === i ? { borderColor: 'var(--accent-primary)' } : {}}>
                                    <button
                                        className="faq-question"
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    >
                                        {faq.q}
                                        <span style={{
                                            transition: 'transform 0.3s ease',
                                            transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)',
                                            fontSize: '0.8rem',
                                        }}>
                                            ▼
                                        </span>
                                    </button>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="faq-answer"
                                        >
                                            {faq.a}
                                        </motion.div>
                                    )}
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
                            <h2>Let&apos;s Build Something Secure, Scalable and Future-Ready</h2>
                            <p>Contact AdhritVerse today and start your digital transformation journey.</p>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <a href="mailto:hello@adhritverse.com" className="btn btn-primary">
                                📧 hello@adhritverse.com
                            </a>
                        </FadeUp>
                    </div>
                </div>
            </section>
        </>
    );
}
