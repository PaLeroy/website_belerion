"use client";

import { type LucideIcon } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

interface DomainCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    applications: string[];
    value: string;
    delay?: number;
}

export default function DomainCard({
    icon: Icon,
    title,
    description,
    applications,
    value,
    delay = 0,
}: DomainCardProps) {
    return (
        <AnimatedSection delay={delay}>
            <div className="group relative h-full border border-border-dark bg-bg-dark-card hover:border-accent/30 transition-all duration-500 p-8">
                {/* Icon */}
                <div className="w-12 h-12 border border-accent/30 flex items-center justify-center text-accent mb-6 group-hover:bg-accent/10 transition-colors duration-300">
                    <Icon size={22} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold tracking-tight text-text-primary mb-3">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                    {description}
                </p>

                {/* Applications */}
                <div className="space-y-2 mb-6">
                    {applications.map((app) => (
                        <div key={app} className="flex items-start gap-2">
                            <span className="w-1 h-1 bg-accent rounded-full mt-2 shrink-0" />
                            <span className="text-sm text-text-secondary">{app}</span>
                        </div>
                    ))}
                </div>

                {/* Value */}
                <div className="pt-4 border-t border-border-dark">
                    <p className="font-mono text-xs text-accent tracking-wider uppercase mb-1">
                        Value
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">{value}</p>
                </div>
            </div>
        </AnimatedSection>
    );
}
