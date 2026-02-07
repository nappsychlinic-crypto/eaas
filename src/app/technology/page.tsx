'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const architectureLayers = [
    {
        name: 'API Gateway',
        description: 'Rate limiting, authentication, request routing',
        tech: ['Kong', 'JWT', 'OAuth 2.0'],
        color: 'var(--quantum-cyan)',
    },
    {
        name: 'Application Layer',
        description: 'Business logic, transaction orchestration, webhooks',
        tech: ['Node.js', 'TypeScript', 'Express'],
        color: 'var(--quantum-green)',
    },
    {
        name: 'Blockchain Layer',
        description: 'Immutable audit trails, smart contracts, consensus',
        tech: ['Hyperledger Besu', 'IBFT 2.0', 'Solidity'],
        color: 'var(--quantum-purple)',
    },
    {
        name: 'Data Layer',
        description: 'Transaction state, analytics, caching',
        tech: ['PostgreSQL', 'Redis', 'TimescaleDB'],
        color: 'var(--quantum-gold)',
    },
];

const securityFeatures = [
    {
        category: 'Data Protection',
        features: [
            { name: 'Encryption at Rest', status: 'Active', detail: 'AES-256 for all stored data' },
            { name: 'Encryption in Transit', status: 'Active', detail: 'TLS 1.3 for all communications' },
            { name: 'Key Management', status: 'Active', detail: 'AWS KMS + HSM for cryptographic keys' },
            { name: 'Data Masking', status: 'Active', detail: 'PII redaction in logs and exports' },
        ],
    },
    {
        category: 'Access Control',
        features: [
            { name: 'RBAC', status: 'Active', detail: 'Role-based access with least privilege' },
            { name: 'MFA', status: 'Active', detail: 'Multi-factor auth for all admin access' },
            { name: 'API Keys', status: 'Active', detail: 'Scoped keys with rotation policies' },
            { name: 'IP Whitelisting', status: 'Available', detail: 'Optional IP restrictions' },
        ],
    },
    {
        category: 'Monitoring',
        features: [
            { name: 'SIEM Integration', status: 'Active', detail: 'Real-time security event monitoring' },
            { name: 'Anomaly Detection', status: 'Active', detail: 'ML-based fraud detection' },
            { name: 'Audit Logging', status: 'Active', detail: 'Complete audit trail on blockchain' },
            { name: 'Penetration Testing', status: 'Quarterly', detail: 'Regular third-party VAPT' },
        ],
    },
];

const blockchainDetails = {
    network: 'Hyperledger Besu',
    consensus: 'IBFT 2.0 (Istanbul Byzantine Fault Tolerant)',
    blockTime: '2 seconds',
    nodes: '4 validator nodes (expandable)',
    features: [
        'Enterprise-grade permissioned network',
        'EVM-compatible smart contracts',
        'Privacy groups for confidential transactions',
        'Tri-state validation system',
    ],
};

const triStateSteps = [
    {
        state: 'Intent',
        description: 'Transaction intent recorded with cryptographic signature',
        hash: 'SHA-256 hash of deal terms',
        color: 'var(--quantum-cyan)',
    },
    {
        state: 'Execution',
        description: 'State changes recorded as execution proceeds',
        hash: 'Merkle root of state transitions',
        color: 'var(--quantum-green)',
    },
    {
        state: 'Verification',
        description: 'Final state validated and sealed on-chain',
        hash: 'Block hash with timestamp',
        color: 'var(--quantum-purple)',
    },
];

const certifications = [
    { name: 'ISO 27001', status: 'In Progress', year: '2024' },
    { name: 'SOC 2 Type II', status: 'Planned', year: '2025' },
    { name: 'PCI DSS', status: 'Not Required', year: '-' },
    { name: 'VAPT', status: 'Quarterly', year: 'Ongoing' },
];

export default function TechnologyPage() {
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
                            Technology Deep Dive
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            <span className="gradient-text">Bank Grade</span> Security Architecture
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                            Enterprise blockchain, bank-grade security, and battle-tested infrastructure
                            powering trust for Digital India.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Architecture Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Platform <span className="gradient-text">Architecture</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Multi-layer architecture designed for security, scalability, and reliability
                        </p>
                    </motion.div>

                    <div className="space-y-4 max-w-4xl mx-auto">
                        {architectureLayers.map((layer, index) => (
                            <motion.div
                                key={layer.name}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card
                                    className="glass-card border-white/5 hover:border-white/10 transition-all"
                                    style={{ borderLeftColor: layer.color, borderLeftWidth: '4px' }}
                                >
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-lg">{layer.name}</CardTitle>
                                        <div className="flex gap-2">
                                            {layer.tech.map((t) => (
                                                <Badge key={t} variant="secondary" className="text-xs">
                                                    {t}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>{layer.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Blockchain Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Badge variant="outline" className="mb-4 border-[var(--quantum-cyan)]/30 text-[var(--quantum-cyan)]">
                                Blockchain
                            </Badge>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                <span className="gradient-text">Hyperledger Besu</span> Network
                            </h2>
                            <p className="text-lg text-muted-foreground mb-6">
                                Our private, permissioned blockchain provides immutable audit trails
                                for every transaction state change.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                                    <span className="text-muted-foreground">Network</span>
                                    <span className="font-medium">{blockchainDetails.network}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                                    <span className="text-muted-foreground">Consensus</span>
                                    <span className="font-medium text-sm">{blockchainDetails.consensus}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                                    <span className="text-muted-foreground">Block Time</span>
                                    <span className="font-medium">{blockchainDetails.blockTime}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                                    <span className="text-muted-foreground">Validator Nodes</span>
                                    <span className="font-medium">{blockchainDetails.nodes}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                {blockchainDetails.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-2 text-sm">
                                        <div className="w-2 h-2 rounded-full bg-[var(--quantum-green)]" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="glass-card border-white/5">
                                <CardHeader>
                                    <CardTitle>Tri-State Validation System</CardTitle>
                                    <CardDescription>
                                        Cryptographic accountability at every stage
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {triStateSteps.map((step, index) => (
                                        <div key={step.state} className="relative">
                                            <div className="flex items-start gap-4">
                                                <div
                                                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold shrink-0"
                                                    style={{
                                                        backgroundColor: `${step.color}20`,
                                                        border: `2px solid ${step.color}`,
                                                        color: step.color
                                                    }}
                                                >
                                                    {index + 1}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-lg mb-1">{step.state}</div>
                                                    <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                                                    <code className="text-xs bg-black/30 px-2 py-1 rounded font-mono text-[var(--quantum-cyan)]">
                                                        {step.hash}
                                                    </code>
                                                </div>
                                            </div>
                                            {index < triStateSteps.length - 1 && (
                                                <div className="absolute left-6 top-14 w-0.5 h-8 bg-gradient-to-b from-white/20 to-transparent" />
                                            )}
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Security Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <Badge variant="outline" className="mb-4 border-[var(--quantum-green)]/30 text-[var(--quantum-green)]">
                            Security
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            <span className="gradient-text">Defense in Depth</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Multi-layer security controls protecting every transaction
                        </p>
                    </motion.div>

                    <Tabs defaultValue="data-protection" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 gap-2 bg-transparent h-auto mb-8">
                            {securityFeatures.map((category) => (
                                <TabsTrigger
                                    key={category.category}
                                    value={category.category.toLowerCase().replace(/\s+/g, '-')}
                                    className="data-[state=active]:bg-[var(--quantum-green)]/10 data-[state=active]:border-[var(--quantum-green)]/30 border border-white/10 py-3"
                                >
                                    {category.category}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                        {securityFeatures.map((category) => (
                            <TabsContent key={category.category} value={category.category.toLowerCase().replace(/\s+/g, '-')}>
                                <Card className="glass-card border-white/5">
                                    <CardContent className="pt-6">
                                        <Table>
                                            <TableHeader>
                                                <TableRow className="border-white/5">
                                                    <TableHead>Feature</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead>Details</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {category.features.map((feature) => (
                                                    <TableRow key={feature.name} className="border-white/5">
                                                        <TableCell className="font-medium">{feature.name}</TableCell>
                                                        <TableCell>
                                                            <Badge
                                                                variant={feature.status === 'Active' ? 'default' : 'secondary'}
                                                                className={feature.status === 'Active' ? 'bg-[var(--quantum-green)] text-black' : ''}
                                                            >
                                                                {feature.status}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell className="text-muted-foreground">{feature.detail}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </section>

            {/* Certifications Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Certifications & <span className="gradient-text">Compliance</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={cert.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-white/5 text-center h-full">
                                    <CardHeader>
                                        <CardTitle className="text-lg">{cert.name}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <Badge
                                            variant={cert.status === 'In Progress' || cert.status === 'Quarterly' ? 'default' : 'secondary'}
                                            className={cert.status === 'Quarterly' ? 'bg-[var(--quantum-green)] text-black' : ''}
                                        >
                                            {cert.status}
                                        </Badge>
                                        <p className="text-sm text-muted-foreground mt-2">{cert.year}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Infrastructure Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Infrastructure <span className="gradient-text">Reliability</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <Card className="glass-card border-white/5 text-center">
                            <CardHeader>
                                <CardTitle className="text-4xl gradient-text">99.99%</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">Uptime SLA</p>
                            </CardContent>
                        </Card>
                        <Card className="glass-card border-white/5 text-center">
                            <CardHeader>
                                <CardTitle className="text-4xl gradient-text">&lt;200ms</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">API Response P95</p>
                            </CardContent>
                        </Card>
                        <Card className="glass-card border-white/5 text-center">
                            <CardHeader>
                                <CardTitle className="text-4xl gradient-text">&lt;4 hrs</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">Disaster Recovery RTO</p>
                            </CardContent>
                        </Card>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="mt-12 max-w-2xl mx-auto"
                    >
                        <div className="flex justify-between text-sm text-muted-foreground mb-2">
                            <span>Current System Health</span>
                            <span className="text-[var(--quantum-green)]">Operational</span>
                        </div>
                        <Progress value={100} className="h-2" />
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding">
                <div className="container-custom text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Ready to Build on <span className="gradient-text">Trusted Infrastructure</span>?
                        </h2>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/developers">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black">
                                    Explore API Docs
                                </Button>
                            </Link>
                            <Link href="/security">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    Security Details
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
