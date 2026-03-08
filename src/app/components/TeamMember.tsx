"use client";

import Image from "next/image";
import { Linkedin, Globe, Twitter } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

interface SocialLink {
    type: "linkedin" | "website" | "x";
    url: string;
}

interface TeamMemberProps {
    name: string;
    role: string;
    description?: string;
    image?: string;
    socials?: SocialLink[];
    delay?: number;
}

const SOCIAL_ICONS = {
    linkedin: Linkedin,
    website: Globe,
    x: Twitter,
};

export default function TeamMember({
    name,
    role,
    description,
    image,
    socials,
    delay = 0,
}: TeamMemberProps) {
    return (
        <AnimatedSection delay={delay}>
            <div className="relative border border-border-dark bg-bg-dark-card hover:border-accent/30 transition-all duration-500 text-center p-8">
                {/* Avatar */}
                <div className="w-24 h-24 mx-auto mb-6 overflow-hidden bg-bg-dark-elevated border border-border-dark flex items-center justify-center rounded-full">
                    {image ? (
                        <Image
                            src={image}
                            alt={name}
                            width={96}
                            height={96}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <span className="font-display text-2xl font-bold text-accent">
                            {name
                                .split(" ")
                                .filter((n) => !n.includes("."))
                                .map((n) => n[0])
                                .join("")}
                        </span>
                    )}
                </div>

                <h3 className="font-display text-lg font-bold tracking-tight text-text-primary mb-1">
                    {name}
                </h3>
                <p className="font-mono text-xs text-accent tracking-wider uppercase">
                    {role}
                </p>
                {description && (
                    <p className="text-base text-text-secondary leading-relaxed mt-3">
                        {description}
                    </p>
                )}

                {/* Social links */}
                {socials && socials.length > 0 && (
                    <div className="flex items-center justify-center gap-3 mt-4">
                        {socials.map((social) => {
                            const Icon = SOCIAL_ICONS[social.type];
                            return (
                                <a
                                    key={social.type}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-8 h-8 flex items-center justify-center text-text-tertiary hover:text-accent transition-colors"
                                    aria-label={`${name} on ${social.type}`}
                                >
                                    <Icon size={16} strokeWidth={1.5} />
                                </a>
                            );
                        })}
                    </div>
                )}
            </div>
        </AnimatedSection>
    );
}
