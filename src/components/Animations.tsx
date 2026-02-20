'use client';

import { motion } from 'framer-motion';
import { CSSProperties, ReactNode } from 'react';

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    style?: CSSProperties;
}

export function FadeUp({ children, className = '', delay = 0, style }: AnimatedSectionProps) {
    return (
        <motion.div
            className={className}
            style={style}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
            {children}
        </motion.div>
    );
}

export function FadeIn({ children, className = '', delay = 0, style }: AnimatedSectionProps) {
    return (
        <motion.div
            className={className}
            style={style}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay }}
        >
            {children}
        </motion.div>
    );
}

export function ScaleIn({ children, className = '', delay = 0, style }: AnimatedSectionProps) {
    return (
        <motion.div
            className={className}
            style={style}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay }}
        >
            {children}
        </motion.div>
    );
}

export function SlideInLeft({ children, className = '', delay = 0, style }: AnimatedSectionProps) {
    return (
        <motion.div
            className={className}
            style={style}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay }}
        >
            {children}
        </motion.div>
    );
}

export function SlideInRight({ children, className = '', delay = 0, style }: AnimatedSectionProps) {
    return (
        <motion.div
            className={className}
            style={style}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay }}
        >
            {children}
        </motion.div>
    );
}

interface StaggerProps {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
}

export function StaggerContainer({ children, className = '', style }: StaggerProps) {
    return (
        <motion.div
            className={className}
            style={style}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={{
                visible: {
                    transition: {
                        staggerChildren: 0.1,
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({ children, className = '', style }: StaggerProps) {
    return (
        <motion.div
            className={className}
            style={style}
            variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
        >
            {children}
        </motion.div>
    );
}
