'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const teamMembers = [
    {
        name: 'Founder & CEO',
        role: 'Vision & Strategy',
        bio: '15+ years in fintech and payments. Previously led product at leading payment gateway.',
        avatar: 'FC',
    },
    {
        name: 'Co-Founder & CTO',
        role: 'Technology & Architecture',
        bio: 'Former Principal Engineer at major cloud provider. Expert in distributed systems and blockchain.',
        avatar: 'CT',
    },
    {
        name: 'Head of Compliance',
        role: 'Regulatory & Legal',
        bio: 'Ex-RBI officer with 20 years in banking regulation. Deep expertise in PSS Act and PMLA.',
        avatar: 'HC',
    },
    {
        name: 'VP Engineering',
        role: 'Platform & Infrastructure',
        bio: 'Built scalable fintech platforms processing billions. Expert in security and reliability.',
        avatar: 'VE',
    },
];

const values = [
    {
        title: 'Trust First',
        description: 'We build infrastructure that prioritizes security and reliability over rapid growth.',
        icon: '🛡️',
    },
    {
        title: 'Transparency',
        description: 'Blockchain-backed audit trails ensure every transaction is verifiable and immutable.',
        icon: '🔍',
    },
    {
        title: 'Partner Success',
        description: "Our Founder's 1000 program reflects our commitment to customer success over short-term revenue.",
        icon: '🤝',
    },
    {
        title: 'Innovation',
        description: 'We leverage cutting-edge technology to solve age-old trust problems in commerce.',
        icon: '💡',
    },
];

const timeline = [
    { year: '2023', event: 'Company founded with vision to build trust infrastructure' },
    { year: '2024 Q1', event: 'Seed funding secured, core team assembled' },
    { year: '2024 Q2', event: 'Platform MVP launched, first pilot customers' },
    { year: '2024 Q3', event: "Founder's 1000 program announced" },
    { year: '2024 Q4', event: 'Bank partnerships established, ISO 27001 certification' },
    { year: '2025', event: 'Series A, 500+ platform customers targeted' },
];

export default function AboutPage() {
    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={fadeInUp}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <Badge variant="outline" className="mb-6 border-[var(--quantum-cyan)]/30 text-[var(--quantum-cyan)]">
                            Our Story
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Building the <span className="gradient-text">Trust Layer</span> for Digital India
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                            We believe that trust should be programmable, verifiable, and accessible to every
                            platform enabling digital commerce.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Our <span className="gradient-text">Mission</span>
                            </h2>
                            <p className="text-lg text-muted-foreground mb-6">
                                Digital commerce in India suffers from a ₹15,000+ crore trust gap annually.
                                Platforms lose revenue, sellers face payment delays, and buyers lack protection.
                            </p>
                            <p className="text-lg text-muted-foreground mb-6">
                                We&apos;re building the infrastructure layer that enables any platform to embed
                                bank-grade, blockchain-secured escrow into their transactions — without the
                                regulatory complexity of becoming a Payment Aggregator.
                            </p>
                            <p className="text-lg text-foreground font-medium">
                                Trust shouldn&apos;t be a competitive advantage. It should be infrastructure.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card border-white/5 p-8"
                        >
                            <div className="space-y-6">
                                <div>
                                    <div className="text-4xl font-bold gradient-text">₹15,000 Cr+</div>
                                    <p className="text-muted-foreground">Annual trust gap in digital commerce</p>
                                </div>
                                <Separator className="bg-white/10" />
                                <div>
                                    <div className="text-4xl font-bold gradient-text">67%</div>
                                    <p className="text-muted-foreground">SMEs cite trust as barrier to digital trade</p>
                                </div>
                                <Separator className="bg-white/10" />
                                <div>
                                    <div className="text-4xl font-bold gradient-text">4-6 weeks</div>
                                    <p className="text-muted-foreground">Average payment dispute resolution time</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Our <span className="gradient-text">Values</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Principles that guide how we build and operate
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full text-center">
                                    <CardHeader>
                                        <div className="text-4xl mb-4">{value.icon}</div>
                                        <CardTitle>{value.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>{value.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Leadership <span className="gradient-text">Team</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Experienced operators building the future of trust infrastructure
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full">
                                    <CardHeader className="text-center">
                                        <Avatar className="w-20 h-20 mx-auto mb-4 border-2 border-[var(--quantum-cyan)]/30">
                                            <AvatarFallback className="bg-gradient-to-br from-[var(--quantum-cyan)] to-[var(--quantum-purple)] text-black text-xl font-bold">
                                                {member.avatar}
                                            </AvatarFallback>
                                        </Avatar>
                                        <CardTitle className="text-lg">{member.name}</CardTitle>
                                        <Badge variant="secondary" className="mt-2">{member.role}</Badge>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-center">{member.bio}</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Our <span className="gradient-text">Journey</span>
                        </h2>
                    </motion.div>

                    <div className="max-w-3xl mx-auto">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={item.year}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex gap-4 mb-8"
                            >
                                <div className="flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-[var(--quantum-cyan)] glow-cyan" />
                                    {index < timeline.length - 1 && (
                                        <div className="w-0.5 h-full bg-gradient-to-b from-[var(--quantum-cyan)] to-transparent" />
                                    )}
                                </div>
                                <div>
                                    <div className="text-[var(--quantum-cyan)] font-semibold mb-1">{item.year}</div>
                                    <p className="text-foreground">{item.event}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Join Us in Building <span className="gradient-text">Trust Infrastructure</span>
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Whether you&apos;re a platform looking to integrate or a builder wanting to join our team
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black hover:bg-[var(--quantum-cyan)]/90">
                                    Partner With Us
                                </Button>
                            </Link>
                            <Link href="/founders-1000">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    Founder&apos;s 1000 Program
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
