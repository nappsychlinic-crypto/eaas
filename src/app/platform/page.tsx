'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const platformFeatures = [
    {
        title: 'Virtual Escrow Accounts',
        description: 'Bank-partnered virtual accounts for each transaction. Funds held securely with full regulatory compliance.',
        details: [
            'Partner bank custody (ICICI, HDFC, Yes Bank)',
            'Real-time balance tracking',
            'Automatic reconciliation',
            'Full audit trail',
        ],
    },
    {
        title: 'Smart Condition Engine',
        description: 'Define release conditions that trigger automatically or require manual approval.',
        details: [
            'Milestone-based releases',
            'Time-based auto-release',
            'Multi-party approval workflows',
            'Custom condition scripting',
        ],
    },
    {
        title: 'Blockchain Audit Trail',
        description: 'Every state change recorded on Hyperledger Besu for immutable, cryptographic proof.',
        details: [
            'Tri-state validation (Intent → Execution → Verification)',
            'Tamper-evident records',
            'Legal admissibility (IT Act Section 65B)',
            'Real-time block explorer',
        ],
    },
    {
        title: 'Dispute Resolution',
        description: 'Built-in mechanisms for handling disagreements with evidence-based arbitration.',
        details: [
            'Automated evidence collection',
            'Escalation workflows',
            'Third-party arbitrator integration',
            'Resolution tracking dashboard',
        ],
    },
];

const integrationSteps = [
    {
        step: 1,
        title: 'API Integration',
        description: 'Connect your platform using our REST APIs or SDKs',
        time: '1-2 days',
    },
    {
        step: 2,
        title: 'Sandbox Testing',
        description: 'Test all flows in our sandbox environment',
        time: '3-5 days',
    },
    {
        step: 3,
        title: 'Compliance Review',
        description: 'Quick review of your platform and use case',
        time: '2-3 days',
    },
    {
        step: 4,
        title: 'Go Live',
        description: 'Launch with production credentials',
        time: '1 day',
    },
];

const useCases = [
    {
        title: 'Trade Transactions',
        description: 'Secure B2B trade with milestone-based fund release',
        flow: 'PO Created → Funds Deposited → Goods Shipped → Delivery Confirmed → Payment Released',
    },
    {
        title: 'Service Contracts',
        description: 'Protect freelancers and clients with milestone escrow',
        flow: 'Contract Signed → Milestone Funded → Work Delivered → Approved → Payment Released',
    },
    {
        title: 'Property Transactions',
        description: 'RERA-compliant escrow for real estate',
        flow: 'Agreement Signed → Token Amount → Verification → Registration → Full Release',
    },
    {
        title: 'COD Reconciliation',
        description: 'Secure cash-on-delivery for logistics partners',
        flow: 'Order Created → Delivery → POD Captured → Auto-Reconcile → Remit to Seller',
    },
];

export default function PlatformPage() {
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
                            Platform Overview
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            <span className="gradient-text">Programmable Trust</span> for Digital Commerce
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Embed bank-grade escrow into your platform with a few API calls.
                            No PA license required. Go live in weeks, not months.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/developers">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black">
                                    View API Docs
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

            {/* How It Works Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            How <span className="gradient-text">EaaS Works</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Simple integration, powerful trust mechanics
                        </p>
                    </motion.div>

                    {/* Visual Flow */}
                    <div className="max-w-4xl mx-auto mb-16">
                        <div className="glass-card border-white/5 p-8">
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                                {['Buyer', 'Funds', 'EaaS Escrow', 'Conditions Met', 'Seller'].map((step, index) => (
                                    <div key={step} className="flex flex-col items-center">
                                        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2 ${index === 2
                                                ? 'bg-gradient-to-br from-[var(--quantum-cyan)] to-[var(--quantum-green)] text-black'
                                                : 'bg-white/5 border border-white/10'
                                            }`}>
                                            {index === 0 && '👤'}
                                            {index === 1 && '💰'}
                                            {index === 2 && '🔐'}
                                            {index === 3 && '✅'}
                                            {index === 4 && '👤'}
                                        </div>
                                        <span className="text-sm text-center">{step}</span>
                                        {index < 4 && (
                                            <div className="hidden md:block absolute translate-x-[100px] w-8 h-0.5 bg-gradient-to-r from-[var(--quantum-cyan)] to-transparent" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Integration Timeline */}
                    <div className="grid md:grid-cols-4 gap-6">
                        {integrationSteps.map((step, index) => (
                            <motion.div
                                key={step.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full">
                                    <CardHeader>
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="w-10 h-10 rounded-full bg-[var(--quantum-cyan)]/20 border border-[var(--quantum-cyan)]/30 flex items-center justify-center text-[var(--quantum-cyan)] font-bold">
                                                {step.step}
                                            </div>
                                            <Badge variant="outline" className="text-xs">{step.time}</Badge>
                                        </div>
                                        <CardTitle className="text-lg">{step.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>{step.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Platform <span className="gradient-text">Features</span>
                        </h2>
                    </motion.div>

                    <Tabs defaultValue="virtual-accounts" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 gap-2 bg-transparent h-auto mb-8">
                            {platformFeatures.map((feature, index) => (
                                <TabsTrigger
                                    key={index}
                                    value={feature.title.toLowerCase().replace(/\s+/g, '-')}
                                    className="data-[state=active]:bg-[var(--quantum-cyan)]/10 data-[state=active]:border-[var(--quantum-cyan)]/30 border border-white/10 py-3 text-xs md:text-sm"
                                >
                                    {feature.title}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                        {platformFeatures.map((feature, index) => (
                            <TabsContent key={index} value={feature.title.toLowerCase().replace(/\s+/g, '-')}>
                                <Card className="glass-card border-white/5">
                                    <CardHeader>
                                        <CardTitle className="text-2xl">{feature.title}</CardTitle>
                                        <CardDescription className="text-lg">{feature.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            {feature.details.map((detail, i) => (
                                                <div key={i} className="flex items-center gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-[var(--quantum-green)]" />
                                                    <span className="text-foreground">{detail}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </section>

            {/* Use Cases Section */}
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

                    <div className="grid md:grid-cols-2 gap-6">
                        {useCases.map((useCase, index) => (
                            <motion.div
                                key={useCase.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 h-full">
                                    <CardHeader>
                                        <CardTitle>{useCase.title}</CardTitle>
                                        <CardDescription>{useCase.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-xs text-muted-foreground font-mono bg-black/30 p-3 rounded-lg overflow-x-auto">
                                            {useCase.flow}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TSP Model Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Badge variant="outline" className="mb-4 border-[var(--quantum-green)]/30 text-[var(--quantum-green)]">
                                Regulatory Framework
                            </Badge>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                TSP Model: <span className="gradient-text">No PA License Required</span>
                            </h2>
                            <p className="text-lg text-muted-foreground mb-6">
                                We operate as a Technology Service Provider (TSP), not a Payment Aggregator.
                                This means lower regulatory burden for both us and our platform partners.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-[var(--quantum-green)]/20 flex items-center justify-center text-xs mt-0.5">✓</div>
                                    <div>
                                        <div className="font-medium">Bank Holds Funds</div>
                                        <div className="text-sm text-muted-foreground">Partner banks custody all escrow funds</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-[var(--quantum-green)]/20 flex items-center justify-center text-xs mt-0.5">✓</div>
                                    <div>
                                        <div className="font-medium">Tripartite Agreement</div>
                                        <div className="text-sm text-muted-foreground">Legal framework between bank, EaaS, and customer</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-[var(--quantum-green)]/20 flex items-center justify-center text-xs mt-0.5">✓</div>
                                    <div>
                                        <div className="font-medium">Faster Go-to-Market</div>
                                        <div className="text-sm text-muted-foreground">No PA license process for your platform</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="glass-card border-white/5">
                                <CardHeader>
                                    <CardTitle>Tripartite Structure</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                                            <div>
                                                <div className="font-medium">Partner Bank</div>
                                                <div className="text-sm text-muted-foreground">Fund Custodian</div>
                                            </div>
                                            <Badge>Licensed Entity</Badge>
                                        </div>
                                        <div className="flex justify-center">
                                            <div className="w-0.5 h-8 bg-gradient-to-b from-[var(--quantum-cyan)] to-[var(--quantum-green)]" />
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-[var(--quantum-cyan)]/10 rounded-lg border border-[var(--quantum-cyan)]/30">
                                            <div>
                                                <div className="font-medium text-[var(--quantum-cyan)]">EaaS Platform</div>
                                                <div className="text-sm text-muted-foreground">Technology Service Provider</div>
                                            </div>
                                            <Badge variant="outline" className="border-[var(--quantum-cyan)]/30">TSP</Badge>
                                        </div>
                                        <div className="flex justify-center">
                                            <div className="w-0.5 h-8 bg-gradient-to-b from-[var(--quantum-green)] to-[var(--quantum-purple)]" />
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                                            <div>
                                                <div className="font-medium">Your Platform</div>
                                                <div className="text-sm text-muted-foreground">End Customer</div>
                                            </div>
                                            <Badge variant="secondary">Integration Partner</Badge>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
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
                            Ready to <span className="gradient-text">Get Started</span>?
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Integrate trust infrastructure in weeks. Free sandbox access available.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/developers">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black">
                                    Start Building
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    Talk to Sales
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
