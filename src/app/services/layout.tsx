import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Services — Advanced Digital Engineering',
    description: 'AdhritVerse provides end-to-end digital engineering solutions combining cybersecurity-first development, AI-powered innovation, blockchain technologies and growth-focused systems.',
    keywords: ['digital product engineering services', 'AI development agency', 'blockchain development services', 'cybersecurity engineering', 'technical SEO optimization', 'startup MVP development'],
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
    return children;
}
