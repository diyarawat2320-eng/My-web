import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Careers — Join the Future of Secure Digital Innovation',
    description: 'Join AdhritVerse and work on cutting-edge technology projects in AI, Web3, cybersecurity and modern web development.',
    keywords: ['technology careers', 'software developer jobs', 'AI engineer opportunities', 'startup tech careers', 'cybersecurity engineering jobs'],
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
    return children;
}
