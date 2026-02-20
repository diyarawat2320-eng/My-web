'use client';

import Link from 'next/link';
import { FadeUp, FadeIn, StaggerContainer, StaggerItem, ScaleIn } from '@/components/Animations';
import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const services = [
  { icon: '🚀', title: 'Digital Product Engineering', desc: 'Custom web applications, SaaS platforms, startup MVP development, backend architecture, API integrations and enterprise-grade systems.' },
  { icon: '📱', title: 'Mobile Development', desc: 'Android, iOS and cross-platform mobile applications with secure backend integration and optimized performance.' },
  { icon: '🤖', title: 'AI & Intelligent Systems', desc: 'AI-powered applications, LLM integrations, automation workflows, recommendation systems and predictive analytics.' },
  { icon: '⛓️', title: 'Blockchain & Web3', desc: 'Smart contracts, decentralized applications (dApps), NFT platforms and Web3 integrations.' },
  { icon: '🔐', title: 'Cybersecurity Engineering', desc: 'Security-first architecture, secure coding practices, vulnerability testing, authentication systems and API protection.' },
  { icon: '📊', title: 'Data & Analytics', desc: 'Business intelligence dashboards, data visualization, analytics systems and predictive modeling.' },
  { icon: '📈', title: 'Growth Engineering', desc: 'Technical SEO optimization, lead generation funnels, performance marketing and conversion-focused strategies.' },
  { icon: '⚙️', title: 'Automation & Integration', desc: 'Workflow automation, CRM integrations and internal dashboards. Coming Soon.' },
];

const trustItems = [
  { icon: '⭐', text: '20+ Projects Delivered' },
  { icon: '🔐', text: 'Cybersecurity-First' },
  { icon: '🤖', text: 'AI & Automation' },
  { icon: '⛓️', text: 'Blockchain & Web3' },
  { icon: '🚀', text: 'Startup-Friendly' },
];

const stats = [
  { value: 20, suffix: '+', label: 'Projects Delivered' },
  { value: 10, suffix: '+', label: 'Team Specialists' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 8, suffix: '+', label: 'Industries Served' },
];

const testimonials = [
  {
    text: 'AdhritVerse delivered a scalable and secure platform with excellent technical execution and clear communication throughout the project.',
    author: 'Startup Founder',
    role: 'Technology Startup'
  },
  {
    text: 'The team understands both development and growth strategy. Highly professional and technically strong.',
    author: 'Business Owner',
    role: 'E-Commerce Business'
  },
  {
    text: 'The engineering approach and focus on security made a significant difference in our product development.',
    author: 'CTO',
    role: 'SaaS Company'
  },
];

const processSteps = [
  { num: '01', title: 'Discovery & Research' },
  { num: '02', title: 'Architecture Planning' },
  { num: '03', title: 'Secure Development' },
  { num: '04', title: 'Testing & Audit' },
  { num: '05', title: 'Deploy & Optimize' },
  { num: '06', title: 'Growth & Scaling' },
];

const showcaseItems = [
  { icon: '🤖', title: 'AI-Powered Platforms', color: 'linear-gradient(135deg, #7c6ef0, #b0a7f9)' },
  { icon: '🔒', title: 'Secure Web Apps', color: 'linear-gradient(135deg, #2dd4c8, #34d399)' },
  { icon: '☁️', title: 'SaaS Systems', color: 'linear-gradient(135deg, #f472b6, #db2777)' },
  { icon: '⛓️', title: 'Blockchain Solutions', color: 'linear-gradient(135deg, #fbbf4d, #d97706)' },
  { icon: '⚙️', title: 'Automation Tools', color: 'linear-gradient(135deg, #b0a7f9, #7c6ef0)' },
];

const insights = [
  {
    tag: 'Engineering',
    title: 'Why Security-First Architecture Matters for Startups',
    desc: 'Building with security in mind from day one saves time, money, and reputation. Here\'s how we approach it.',
    date: 'Feb 2026',
    readTime: '5 min read',
  },
  {
    tag: 'AI & ML',
    title: 'Integrating LLMs into Business Workflows',
    desc: 'Practical patterns for bringing large language models into production environments without the hype.',
    date: 'Jan 2026',
    readTime: '7 min read',
  },
  {
    tag: 'Growth',
    title: 'Technical SEO: The Engineering Perspective',
    desc: 'SEO isn\'t just marketing. Here\'s how engineering teams can make a measurable impact on organic growth.',
    date: 'Jan 2026',
    readTime: '4 min read',
  },
];

const clientLogos = [
  'TechStart Inc.', 'GreenLeaf Agri', 'CryptoVault', 'DataPulse',
  'HealthSync', 'InnoScale', 'ShopVibe', 'CodeNest',
];

const teamExpertise = [    
  'Full-stack Developers', 'AI & ML Engineers', 'Mobile Developers',
  'Cybersecurity Specialists', 'Blockchain Engineers', 'Automation Engineers', 'SEO Strategists'
];

// Animated counter component
function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.max(1, Math.floor(duration / value));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= value) {
        clearInterval(timer);
        setCount(value);
      }
    }, step);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-number">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
          <div className="grid-bg"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <FadeUp>
              <span className="section-label">Cybersecurity-First Engineering</span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1>
                We build secure digital products for{' '}
                <span className="gradient-text">AI, Web3 & modern businesses</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p>
                AdhritVerse is a cybersecurity-first digital engineering agency. We deliver
                scalable web platforms, AI-powered systems, blockchain solutions and
                growth-focused experiences for startups, founders and businesses worldwide.
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className="hero-buttons">
                <Link href="/contact" className="btn btn-primary">
                  Start Your Project →
                </Link>
                <Link href="/case-studies" className="btn btn-secondary">
                  View Case Studies
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="trust-bar">
        <div className="container">
          <StaggerContainer className="trust-items">
            {trustItems.map((item, i) => (
              <StaggerItem key={i}>
                <div className="trust-item">
                  <span className="trust-icon">{item.icon}</span>
                  <span className="trust-text">{item.text}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <AnimatedStat key={i} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section" id="services-overview" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label">What We Do</span>
              <h2 className="section-heading">Engineering services designed for growth</h2>
              <p className="section-description">
                From concept to scale — our technical expertise spans the full product lifecycle.
              </p>
            </div>
          </FadeUp>

          <StaggerContainer className="grid-4">
            {services.map((service, i) => (
              <StaggerItem key={i}>
                <div className="glass-card service-card">
                  <div className="card-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeUp delay={0.3}>
            <div style={{ textAlign: 'center', marginTop: '44px' }}>
              <Link href="/services" className="btn btn-secondary">
                View All Services →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label">Testimonials</span>
              <h2 className="section-heading">Trusted by startups, founders & innovators</h2>
            </div>
          </FadeUp>

          <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative', minHeight: '200px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.4 }}
              >
                <div className="testimonial-card">
                  <p className="testimonial-text">&ldquo;{testimonials[currentTestimonial].text}&rdquo;</p>
                  <p className="testimonial-author">{testimonials[currentTestimonial].author}</p>
                  <p className="testimonial-role">{testimonials[currentTestimonial].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '22px' }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  style={{
                    width: i === currentTestimonial ? '28px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    border: 'none',
                    background: i === currentTestimonial ? 'var(--accent-primary)' : 'var(--border-color)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  aria-label={`View testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UNIQUE POSITIONING */}
      <section className="section unique-section">
        <div className="container">
          <FadeUp>
            <div className="unique-content">
              <span className="section-label">Our Approach</span>
              <h2>Engineering meets security meets growth</h2>
              <p style={{ marginTop: '18px' }}>
                Unlike traditional agencies that separate development and marketing, AdhritVerse
                integrates engineering expertise, cybersecurity practices and growth-focused systems
                into a unified digital strategy — ensuring your product is secure, scalable and
                built for long-term success.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* PROCESS PREVIEW */}
      <section className="section" id="process-preview">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label">How We Work</span>
              <h2 className="section-heading">Our engineering process</h2>
            </div>
          </FadeUp>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '18px', maxWidth: '880px', margin: '0 auto' }}>
            {processSteps.map((step, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <div className="glass-card" style={{ textAlign: 'center', padding: '26px' }}>
                  <div style={{
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    background: 'var(--gradient-text)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '8px',
                    fontFamily: "'Playfair Display', serif",
                  }}>
                    {step.num}
                  </div>
                  <h4 style={{ fontSize: '0.95rem' }}>{step.title}</h4>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.3}>
            <div style={{ textAlign: 'center', marginTop: '36px' }}>
              <Link href="/process" className="btn btn-secondary">
                Learn Our Full Process →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* PROJECT SHOWCASE */}
      <section className="section" id="showcase" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label">Our Work</span>
              <h2 className="section-heading">Solutions across industries</h2>
            </div>
          </FadeUp>

          <StaggerContainer className="grid-3" style={{ maxWidth: '880px', margin: '0 auto' }}>
            {showcaseItems.map((item, i) => (
              <StaggerItem key={i}>
                <div className="glass-card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '18px',
                    background: item.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.8rem',
                    margin: '0 auto 14px',
                  }}>
                    {item.icon}
                  </div>
                  <h4>{item.title}</h4>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeUp delay={0.2}>
            <div style={{ textAlign: 'center', marginTop: '36px' }}>
              <Link href="/case-studies" className="btn btn-primary">
                View Case Studies →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* INSIGHTS / BLOG PREVIEW */}
      <section className="section" id="insights">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label">Insights</span>
              <h2 className="section-heading">From our engineering journal</h2>
              <p className="section-description">
                Thoughts on engineering, security, AI and building digital products that matter.
              </p>
            </div>
          </FadeUp>

          <StaggerContainer className="insights-grid">
            {insights.map((post, i) => (
              <StaggerItem key={i}>
                <div className="insight-card">
                  <span className="insight-tag">{post.tag}</span>
                  <h3>{post.title}</h3>
                  <p>{post.desc}</p>
                  <div className="insight-meta">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CLIENT LOGOS */}
      <section className="clients-strip">
        <div className="container">
          <FadeIn>
            <div className="clients-heading">
              <p>Trusted by innovative teams</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="clients-track">
              {clientLogos.map((name, i) => (
                <span key={i} className="client-logo">{name}</span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="section" id="team" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label">Our People</span>
              <h2 className="section-heading">Engineers, innovators & growth experts</h2>
              <p className="section-description">
                AdhritVerse is powered by a multidisciplinary team of 10+ specialists across web
                engineering, AI development, mobile applications, automation systems, machine learning,
                cybersecurity engineering, blockchain technology and digital growth strategy.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', maxWidth: '780px', margin: '0 auto' }}>
              {teamExpertise.map((skill, i) => (
                <span key={i} style={{
                  padding: '10px 20px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  backdropFilter: 'blur(10px)',
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div style={{ textAlign: 'center', marginTop: '36px' }}>
              <Link href="/about" className="btn btn-secondary">
                Meet Our Team →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <FadeUp>
              <span className="section-label">Get Started</span>
              <h2>Ready to build something secure & scalable?</h2>
              <p>
                Partner with AdhritVerse to transform your ideas into high-performance
                digital products engineered for security, intelligence and growth.
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <Link href="/contact" className="btn btn-primary">
                Schedule Your Consultation →
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
