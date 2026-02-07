'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const painPoints = [
    {
        title: 'Client Non-payment',
        description: 'Freelancers complete work but clients ghost or refuse to pay',
        stat: '34%',
        subtext: 'Freelancers face payment issues',
    },
    {
        title: 'Scope Creep Disputes',
        description: 'Unclear deliverables lead to disagreements',
        stat: '42%',
        subtext: 'Of projects have scope disputes',
    },
    {
        title: 'Platform Trust',
        description: 'Freelancers hesitate to use platforms without payment protection',
        stat: '67%',
        subtext: 'prioritize payment security',
    },
    {
        title: 'Cross-border Complexity',
        description: 'International payments add delays and fees',
        stat: '7-14 days',
        subtext: 'Typical international payout',
    },
];

const features = [
    {
        title: 'Milestone Escrow',
        description: 'Clients fund upfront, release on milestone approval. Freelancers work with confidence.',
        icon: '🎯',
    },
    {
        title: 'Smart Contracts',
        description: 'Define deliverables, deadlines, and acceptance criteria in code.',
        icon: '📝',
    },
    {
        title: 'Revision Tracking',
        description: 'Track revision rounds with automatic release after agreed iterations.',
        icon: '🔄',
    },
    {
        title: 'Dispute Resolution',
        description: 'Built-in mediation with evidence from blockchain audit trail.',
        icon: '⚖️',
    },
    {
        title: 'Instant Payouts',
        description: 'Release funds instantly upon approval, no waiting periods.',
        icon: '⚡',
    },
    {
        title: 'Multi-currency',
        description: 'Accept payments globally, settle in local currency.',
        icon: '💱',
    },
];

const caseStudy = {
    company: 'Creative Services Marketplace',
    challenge: 'High dispute rates and freelancer churn due to payment protection concerns.',
    solution: 'Integrated milestone escrow with automatic release after client approval.',
    results: [
        { metric: 'Freelancer Retention', before: '45%', after: '78%', improvement: '73% better' },
        { metric: 'Average Project Size', before: '₹25,000', after: '₹68,000', improvement: '2.7x larger' },
        { metric: 'Dispute Rate', before: '8%', after: '1.2%', improvement: '85% reduction' },
        { metric: 'Client Repeat Rate', before: '32%', after: '61%', improvement: '91% increase' },
    ],
};

const useCases = [
    {
        type: 'Design Projects',
        description: 'Logo, UI/UX, branding work with revision milestones',
        flow: 'Brief → Concepts → Revisions → Final Delivery → Release',
    },
    {
        type: 'Development Contracts',
        description: 'Software projects with sprint-based funding',
        flow: 'Sprint 1 → Review → Sprint 2 → QA → Deployment → Release',
    },
    {
        type: 'Content Creation',
        description: 'Writing, video, photography with draft approvals',
        flow: 'Draft → Feedback → Final → Approval → Release',
    },
    {
        type: 'Consulting',
        description: 'Hourly or deliverable-based engagements',
        flow: 'Retainer Funded → Hours Logged → Monthly Review → Release',
    },
];

export default function FreelancePage() {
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
                        <Badge variant="outline" className="mb-6 border-[var(--quantum-purple)]/30 text-[var(--quantum-purple)]">
                            Freelance & Gig
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Payment Protection for the <span className="gradient-text">Gig Economy</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Give freelancers confidence and clients security with milestone-based
                            escrow that protects both sides of every project.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact?vertical=freelance">
                                <Button size="lg" className="bg-[var(--quantum-purple)] text-white">
                                    Get Started
                                </Button>
                            </Link>
                            <Link href="#case-study">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    View Case Study
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Pain Points */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            The <span className="gradient-text">Freelancer-Client Trust Gap</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {painPoints.map((point, index) => (
                            <motion.div
                                key={point.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full">
                                    <CardHeader>
                                        <CardTitle className="text-lg">{point.title}</CardTitle>
                                        <CardDescription>{point.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-3xl font-bold gradient-text mb-1">{point.stat}</div>
                                        <div className="text-sm text-muted-foreground">{point.subtext}</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Built for <span className="gradient-text">Creative Work</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full hover:border-[var(--quantum-purple)]/30 transition-colors">
                                    <CardHeader>
                                        <div className="text-3xl mb-4">{feature.icon}</div>
                                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>{feature.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Common <span className="gradient-text">Use Cases</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {useCases.map((useCase, index) => (
                            <motion.div
                                key={useCase.type}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full">
                                    <CardHeader>
                                        <CardTitle>{useCase.type}</CardTitle>
                                        <CardDescription>{useCase.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-xs text-muted-foreground font-mono bg-black/30 p-3 rounded-lg">
                                            {useCase.flow}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Study */}
            <section id="case-study" className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <Badge variant="outline" className="mb-4 border-[var(--quantum-green)]/30 text-[var(--quantum-green)]">
                            Case Study
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            {caseStudy.company}
                        </h2>
                    </motion.div>

                    <div className="grid lg:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
                        <Card className="glass-card border-white/5">
                            <CardHeader>
                                <CardTitle className="text-red-400">Challenge</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{caseStudy.challenge}</p>
                            </CardContent>
                        </Card>
                        <Card className="glass-card border-white/5">
                            <CardHeader>
                                <CardTitle className="text-[var(--quantum-green)]">Solution</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{caseStudy.solution}</p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="glass-card border-[var(--quantum-purple)]/20 max-w-4xl mx-auto">
                        <CardHeader>
                            <CardTitle>Results</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-white/5">
                                        <TableHead>Metric</TableHead>
                                        <TableHead>Before</TableHead>
                                        <TableHead>After</TableHead>
                                        <TableHead>Impact</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {caseStudy.results.map((row) => (
                                        <TableRow key={row.metric} className="border-white/5">
                                            <TableCell className="font-medium">{row.metric}</TableCell>
                                            <TableCell className="text-muted-foreground">{row.before}</TableCell>
                                            <TableCell className="text-[var(--quantum-purple)]">{row.after}</TableCell>
                                            <TableCell>
                                                <Badge className="bg-[var(--quantum-green)] text-black">
                                                    {row.improvement}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Build Trust in Your <span className="gradient-text">Freelance Platform</span>
                        </h2>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/founders-1000">
                                <Button size="lg" className="bg-[var(--quantum-purple)] text-white">
                                    Join Founder&apos;s 1000
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    Schedule Demo
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
