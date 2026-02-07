'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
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
        title: 'Non-payment after Delivery',
        description: 'Sellers ship goods but buyers delay or refuse payment',
        stat: '₹2.3 Lakh Cr',
        subtext: 'Annual working capital locked',
    },
    {
        title: 'Quality Disputes',
        description: 'Buyers receive goods that don\'t match specifications',
        stat: '34%',
        subtext: 'Of B2B disputes are quality-related',
    },
    {
        title: 'Cash Flow Gaps',
        description: 'Long payment cycles strain supplier finances',
        stat: '45-90 days',
        subtext: 'Typical B2B payment cycles',
    },
    {
        title: 'Verification Delays',
        description: 'Manual processes slow down transactions',
        stat: '4-6 weeks',
        subtext: 'Average dispute resolution',
    },
];

const features = [
    {
        title: 'Milestone-based Payments',
        description: 'Release funds at each stage: PO acceptance, shipping, delivery confirmation, quality inspection.',
        icon: '📦',
    },
    {
        title: 'Automatic PO Matching',
        description: 'Auto-match invoices to purchase orders with configurable tolerance for quantity/price variations.',
        icon: '📋',
    },
    {
        title: 'Quality Gates',
        description: 'Define inspection criteria that must be met before payment release.',
        icon: '✅',
    },
    {
        title: 'Multi-party Approvals',
        description: 'Require sign-offs from procurement, quality, and finance before fund release.',
        icon: '👥',
    },
    {
        title: 'Blockchain Audit Trail',
        description: 'Every state change - from PO to payment - recorded immutably.',
        icon: '🔗',
    },
    {
        title: 'ERP Integration',
        description: 'Connect to SAP, Oracle, Tally with pre-built connectors.',
        icon: '🔌',
    },
];

const caseStudy = {
    company: 'Industrial Materials Marketplace',
    challenge: 'High-value B2B transactions with quality concerns and payment delays causing 23% seller churn.',
    solution: 'Integrated EaaS with 3-stage escrow: order confirmation, delivery POD, quality acceptance.',
    results: [
        { metric: 'Seller Churn', before: '23%', after: '8%', improvement: '65% reduction' },
        { metric: 'Payment Cycle', before: '67 days', after: '14 days', improvement: '79% faster' },
        { metric: 'Transaction Value', before: '₹15 Cr/month', after: '₹42 Cr/month', improvement: '2.8x growth' },
        { metric: 'Disputes', before: '12%', after: '2%', improvement: '83% reduction' },
    ],
};

const implementation = [
    {
        phase: 'Phase 1',
        title: 'API Integration',
        duration: '1-2 weeks',
        tasks: [
            'Connect deal creation API to your order management',
            'Set up webhook listeners for status updates',
            'Integrate payment collection flow',
        ],
    },
    {
        phase: 'Phase 2',
        title: 'Workflow Configuration',
        duration: '1 week',
        tasks: [
            'Define milestone templates (PO → Shipping → Delivery → Acceptance)',
            'Configure approval workflows',
            'Set up dispute escalation rules',
        ],
    },
    {
        phase: 'Phase 3',
        title: 'Testing & Launch',
        duration: '1-2 weeks',
        tasks: [
            'End-to-end sandbox testing',
            'Pilot with select transactions',
            'Full production rollout',
        ],
    },
];

export default function B2BPage() {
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
                            B2B Trade
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Secure <span className="gradient-text">B2B Transactions</span> at Scale
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Eliminate payment disputes, accelerate collections, and build trust
                            in your B2B marketplace with programmable escrow.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact?vertical=b2b">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black">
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
                            The <span className="gradient-text">B2B Trust Gap</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Enterprise commerce is plagued by trust issues that cost billions annually
                        </p>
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
                            Built for <span className="gradient-text">Enterprise Trade</span>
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
                                <Card className="glass-card border-white/5 h-full hover:border-[var(--quantum-cyan)]/30 transition-colors">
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

            {/* Case Study */}
            <section id="case-study" className="section-padding bg-[#0a0a12]/50">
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

                    <div className="grid lg:grid-cols-2 gap-8 mb-12">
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

                    <Card className="glass-card border-[var(--quantum-cyan)]/20">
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
                                            <TableCell className="text-[var(--quantum-cyan)]">{row.after}</TableCell>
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

            {/* Implementation */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            <span className="gradient-text">Implementation</span> Timeline
                        </h2>
                        <p className="text-muted-foreground">Go live in 3-5 weeks</p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {implementation.map((phase, index) => (
                            <motion.div
                                key={phase.phase}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full">
                                    <CardHeader>
                                        <Badge variant="outline" className="w-fit mb-2">{phase.phase}</Badge>
                                        <CardTitle className="text-lg">{phase.title}</CardTitle>
                                        <CardDescription>{phase.duration}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-2">
                                            {phase.tasks.map((task, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--quantum-cyan)] mt-1.5" />
                                                    {task}
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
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
                            Ready to Transform <span className="gradient-text">B2B Trust</span>?
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Join leading marketplaces who have eliminated payment disputes with EaaS
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/founders-1000">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black">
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
