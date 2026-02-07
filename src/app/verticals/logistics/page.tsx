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
        title: 'COD Reconciliation',
        description: 'Cash collection and seller remittance is error-prone',
        stat: '₹3+ Lakh Cr',
        subtext: 'Annual COD volume',
    },
    {
        title: 'Settlement Delays',
        description: 'Sellers wait days for delivery confirmation payouts',
        stat: 'T+7 to T+15',
        subtext: 'Typical settlement cycles',
    },
    {
        title: 'Fraud & Disputes',
        description: 'RTO, damage claims, and delivery disputes',
        stat: '2.3%',
        subtext: 'Of shipments disputed',
    },
    {
        title: 'Cash Leakage',
        description: 'Missing COD collections and reconciliation gaps',
        stat: '0.5-1%',
        subtext: 'Revenue leakage rate',
    },
];

const features = [
    {
        title: 'COD Escrow',
        description: 'Collected cash held securely until delivery confirmation and settlement.',
        icon: '💵',
    },
    {
        title: 'POD Integration',
        description: 'Automatic verification via delivery partner POD APIs.',
        icon: '📸',
    },
    {
        title: 'Auto-Reconciliation',
        description: 'Match collections to orders automatically with exception handling.',
        icon: '⚙️',
    },
    {
        title: 'RTO Protection',
        description: 'Handle return-to-origin flows with seller protection mechanisms.',
        icon: '🔄',
    },
    {
        title: 'Multi-partner Support',
        description: 'Integrate with multiple logistics partners in single settlement.',
        icon: '🚚',
    },
    {
        title: 'Real-time Dashboard',
        description: 'Track COD collections, settlements, and exceptions in real-time.',
        icon: '📊',
    },
];

const caseStudy = {
    company: 'E-commerce Aggregator',
    challenge: 'Managing COD across 5 logistics partners with high reconciliation errors and seller complaints.',
    solution: 'Centralized COD escrow with API integrations to all partners and auto-reconciliation.',
    results: [
        { metric: 'Reconciliation Time', before: '72 hours', after: '4 hours', improvement: '94% faster' },
        { metric: 'Settlement Cycle', before: 'T+12', after: 'T+2', improvement: '83% faster' },
        { metric: 'COD Leakage', before: '0.8%', after: '0.1%', improvement: '87% reduction' },
        { metric: 'Seller NPS', before: '23', after: '67', improvement: '+44 points' },
    ],
};

const integrations = [
    { name: 'Delhivery', status: 'Available' },
    { name: 'BlueDart', status: 'Available' },
    { name: 'Ecom Express', status: 'Available' },
    { name: 'XpressBees', status: 'Available' },
    { name: 'Shadowfax', status: 'Coming Soon' },
    { name: 'Custom API', status: 'Available' },
];

export default function LogisticsPage() {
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
                        <Badge variant="outline" className="mb-6 border-orange-500/30 text-orange-500">
                            Logistics & E-commerce
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            <span className="gradient-text">COD Escrow</span> for Logistics
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Eliminate COD reconciliation nightmares. Automatic settlement,
                            POD verification, and real-time tracking for every delivery.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact?vertical=logistics">
                                <Button size="lg" className="bg-orange-500 text-black hover:bg-orange-600">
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
                            The <span className="gradient-text">COD Challenge</span>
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
                            Built for <span className="gradient-text">Last-Mile Logistics</span>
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
                                <Card className="glass-card border-white/5 h-full hover:border-orange-500/30 transition-colors">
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

            {/* Integrations */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Partner <span className="gradient-text">Integrations</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
                        {integrations.map((partner, index) => (
                            <motion.div
                                key={partner.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card className="glass-card border-white/5 text-center">
                                    <CardContent className="pt-6">
                                        <div className="font-medium text-sm mb-2">{partner.name}</div>
                                        <Badge
                                            variant={partner.status === 'Available' ? 'default' : 'secondary'}
                                            className={partner.status === 'Available' ? 'bg-[var(--quantum-green)] text-black text-xs' : 'text-xs'}
                                        >
                                            {partner.status}
                                        </Badge>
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
                        <Badge variant="outline" className="mb-4 border-orange-500/30 text-orange-500">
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
                                <CardTitle className="text-orange-500">Solution</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{caseStudy.solution}</p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="glass-card border-orange-500/20 max-w-4xl mx-auto">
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
                                            <TableCell className="text-orange-500">{row.after}</TableCell>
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
                            Fix Your <span className="gradient-text">COD Reconciliation</span>
                        </h2>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/founders-1000">
                                <Button size="lg" className="bg-orange-500 text-black hover:bg-orange-600">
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
