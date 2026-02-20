import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Case Studies — Real Engineering Projects & Results',
    description: 'Explore AdhritVerse case studies showcasing secure, scalable and intelligent digital solutions for startups and modern businesses.',
    keywords: ['digital product engineering portfolio', 'AI development projects', 'blockchain development case studies', 'secure web development projects', 'SaaS development portfolio'],
};

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
    return children;
}
