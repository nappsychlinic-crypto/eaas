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
        title: 'Payment Disputes',
        description: 'Buyers fear losing deposits, developers delay completions',
        stat: '₹8,000 Cr+',
        subtext: 'Annual real estate disputes',
    },
    {
        title: 'RERA Compliance',
        description: 'Complex escrow requirements for project funds',
        stat: '70%',
        subtext: 'Of projects struggle with compliance',
    },
    {
        title: 'Token Amount Risk',
        description: 'No protection for initial booking amounts',
        stat: '₹2.4 Lakh Cr',
        subtext: 'Annual token money at risk',
    },
    {
        title: 'Delayed Refunds',
        description: 'Cancellation refunds take months',
        stat: '90-180 days',
        subtext: 'Typical refund timelines',
    },
];

const features = [
    {
        title: 'RERA-Compliant Escrow',
        description: 'Full compliance with state RERA regulations for project fund management.',
        icon: '📜',
    },
    {
        title: 'Milestone-based Release',
        description: 'Link payments to construction milestones with third-party verification.',
        icon: '🏗️',
    },
    {
        title: 'Token Protection',
        description: 'Secure booking amounts with conditional release based on documentation.',
        icon: '🔐',
    },
    {
        title: 'Title Verification',
        description: 'Integrate with legal verification services before fund release.',
        icon: '✅',
    },
    {
        title: 'Registry Integration',
        description: 'Link final payment to registration completion.',
        icon: '📋',
    },
    {
        title: 'Refund Automation',
        description: 'Automatic refund processing based on agreement terms.',
        icon: '💸',
    },
];

const caseStudy = {
    company: 'PropTech Booking Platform',
    challenge: 'Buyers hesitant to pay token amounts due to refund concerns, limiting conversions.',
    solution: 'Integrated escrow for token amounts with automatic refund rules and milestone tracking.',
    results: [
        { metric: 'Booking Conversion', before: '12%', after: '34%', improvement: '183% increase' },
        { metric: 'Avg. Token Size', before: '₹1.8 Lakh', after: '₹4.2 Lakh', improvement: '133% larger' },
        { metric: 'Dispute Rate', before: '18%', after: '3%', improvement: '83% reduction' },
        { metric: 'Refund Time', before: '67 days', after: '3 days', improvement: '95% faster' },
    ],
};

const flows = [
    {
        type: 'New Property Booking',
        steps: [
            'Buyer selects property',
            'Token amount funded to escrow',
            'Documentation verified',
            'Agreement executed',
            'Token released to developer',
        ],
    },
    {
        type: 'Construction-linked Payment',
        steps: [
            'Buyer funds stage payment',
            'Construction milestone reached',
            'Third-party verification',
            'Buyer approval',
            'Payment released',
        ],
    },
    {
        type: 'Resale Transaction',
        steps: [
            'Buyer funds full amount',
            'Title verification completed',
            'NOCs obtained',
            'Registration done',
            'Seller receives payment',
        ],
    },
];

export default function PropTechPage() {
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
                        <Badge variant="outline" className="mb-6 border-[var(--quantum-green)]/30 text-[var(--quantum-green)]">
                            Real Estate
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            <span className="gradient-text">RERA-Compliant</span> Property Escrow
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Protect property transactions with blockchain-secured escrow.
                            From token amounts to final registration, every rupee tracked.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact?vertical=proptech">
                                <Button size="lg" className="bg-[var(--quantum-green)] text-black">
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
                            The <span className="gradient-text">Real Estate Trust Crisis</span>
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
                            Built for <span className="gradient-text">Property Transactions</span>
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
                                <Card className="glass-card border-white/5 h-full hover:border-[var(--quantum-green)]/30 transition-colors">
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

            {/* Transaction Flows */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Transaction <span className="gradient-text">Flows</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {flows.map((flow, index) => (
                            <motion.div
                                key={flow.type}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full">
                                    <CardHeader>
                                        <CardTitle className="text-lg">{flow.type}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ol className="space-y-3">
                                            {flow.steps.map((step, i) => (
                                                <li key={i} className="flex items-center gap-3 text-sm">
                                                    <div className="w-6 h-6 rounded-full bg-[var(--quantum-green)]/20 border border-[var(--quantum-green)]/30 flex items-center justify-center text-xs text-[var(--quantum-green)]">
                                                        {i + 1}
                                                    </div>
                                                    <span className="text-muted-foreground">{step}</span>
                                                </li>
                                            ))}
                                        </ol>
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
                        <Badge variant="outline" className="mb-4 border-[var(--quantum-cyan)]/30 text-[var(--quantum-cyan)]">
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

                    <Card className="glass-card border-[var(--quantum-green)]/20 max-w-4xl mx-auto">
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
                                            <TableCell className="text-[var(--quantum-green)]">{row.after}</TableCell>
                                            <TableCell>
                                                <Badge className="bg-[var(--quantum-cyan)] text-black">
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
                            Transform <span className="gradient-text">Property Transactions</span>
                        </h2>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/founders-1000">
                                <Button size="lg" className="bg-[var(--quantum-green)] text-black">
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
