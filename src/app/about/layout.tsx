import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us — Engineering Secure Digital Solutions',
    description: 'AdhritVerse is a cybersecurity-first digital engineering agency led by Hritik Jaiswal, specializing in building modern web platforms, AI-powered systems, and blockchain applications.',
    keywords: ['about AdhritVerse', 'digital engineering agency', 'cybersecurity-first development', 'Hritik Jaiswal'],
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
