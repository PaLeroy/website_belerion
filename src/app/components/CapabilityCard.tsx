"use client";

import { type LucideIcon } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

interface CapabilityCardProps {
    icon: LucideIcon;
    title: string;
    points: string[];
    delay?: number;
    light?: boolean;
}

export default function CapabilityCard({
    icon: Icon,
    title,
    points,
    delay = 0,
    light = false,
}: CapabilityCardProps) {
    return (
        <AnimatedSection delay={delay}>
            <div
                className={`group relative h-full p-6 border transition-all duration-500 ${light
                        ? "border-border-light bg-bg-light-card hover:border-accent/40 hover:shadow-lg"
                        : "border-border-dark bg-bg-dark-card hover:border-accent/30"
                    }`}
            >
                {/* Icon */}
                <div
                    className={`w-10 h-10 flex items-center justify-center mb-5 border transition-colors duration-300 ${light
                            ? "border-accent/30 text-accent group-hover:bg-accent/10"
                            : "border-accent/30 text-accent group-hover:bg-accent/10"
                        }`}
                >
                    <Icon size={18} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3
                    className={`font-display text-lg font-semibold tracking-tight mb-4 ${light ? "text-text-dark" : "text-text-primary"
                        }`}
                >
                    {title}
                </h3>

                {/* Points */}
                <ul className="space-y-2">
                    {points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                            <span className="w-1 h-1 bg-accent rounded-full mt-2 shrink-0" />
                            <span
                                className={`text-sm leading-relaxed ${light ? "text-text-dark-secondary" : "text-text-secondary"
                                    }`}
                            >
                                {point}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </AnimatedSection>
    );
}
