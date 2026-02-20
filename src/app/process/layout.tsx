import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Process — Secure Engineering Workflow',
    description: 'AdhritVerse follows a structured, cybersecurity-first engineering workflow to ensure every digital product is secure, scalable and built for long-term growth.',
    keywords: ['secure development process', 'digital product development workflow', 'software architecture planning', 'cybersecurity development lifecycle', 'startup development process'],
};

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
    return children;
}
