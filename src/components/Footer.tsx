import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3>AdhritVerse</h3>
                        <p>
                            Cybersecurity-first digital engineering agency delivering scalable
                            web platforms, AI-powered systems, blockchain solutions and
                            growth-focused digital experiences.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Services</h4>
                        <ul>
                            <li><Link href="/services#product-engineering">Product Engineering</Link></li>
                            <li><Link href="/services#ai-ml">AI & Machine Learning</Link></li>
                            <li><Link href="/services#blockchain">Blockchain & Web3</Link></li>
                            <li><Link href="/services#cybersecurity">Cybersecurity</Link></li>
                            <li><Link href="/services#growth">Growth Engineering</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/case-studies">Case Studies</Link></li>
                            <li><Link href="/process">Our Process</Link></li>
                            <li><Link href="/careers">Careers</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Connect</h4>
                        <ul>
                            <li><a href="mailto:hello@adhritverse.com">hello@adhritverse.com</a></li>
                            <li><a href="mailto:careers@adhritverse.com">careers@adhritverse.com</a></li>
                            <li><span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Remote-first Agency</span></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} AdhritVerse. All rights reserved.</p>
                    <p>Engineered with 🔐 Security First</p>
                </div>
            </div>
        </footer>
    );
}
