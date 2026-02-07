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

const sdks = [
    { name: 'Node.js', status: 'Available', icon: '🟢' },
    { name: 'Python', status: 'Available', icon: '🐍' },
    { name: 'Go', status: 'Coming Soon', icon: '🔵' },
    { name: 'Java', status: 'Coming Soon', icon: '☕' },
];

const endpoints = [
    {
        method: 'POST',
        path: '/v1/deals',
        description: 'Create a new escrow deal',
        methodColor: 'bg-green-500',
    },
    {
        method: 'GET',
        path: '/v1/deals/{id}',
        description: 'Get deal details and status',
        methodColor: 'bg-blue-500',
    },
    {
        method: 'POST',
        path: '/v1/deals/{id}/fund',
        description: 'Generate payment link for funding',
        methodColor: 'bg-green-500',
    },
    {
        method: 'POST',
        path: '/v1/deals/{id}/release',
        description: 'Release funds (full or partial)',
        methodColor: 'bg-green-500',
    },
    {
        method: 'POST',
        path: '/v1/deals/{id}/dispute',
        description: 'Raise a dispute on a deal',
        methodColor: 'bg-green-500',
    },
    {
        method: 'GET',
        path: '/v1/webhooks',
        description: 'List webhook endpoints',
        methodColor: 'bg-blue-500',
    },
];

const webhookEvents = [
    'deal.created',
    'deal.funded',
    'deal.milestone_completed',
    'deal.released',
    'deal.disputed',
    'deal.cancelled',
];

const codeExamples = {
    create: `const eaas = require('@eaas/sdk');

const deal = await eaas.deals.create({
  title: 'Website Development Project',
  description: 'Full-stack web application',
  buyer: {
    email: 'buyer@example.com',
    name: 'Acme Corp'
  },
  seller: {
    email: 'seller@example.com',
    name: 'Dev Agency'
  },
  amount: 150000, // Amount in paise (₹1,500)
  currency: 'INR',
  milestones: [
    { name: 'Design', amount: 50000 },
    { name: 'Development', amount: 75000 },
    { name: 'Testing', amount: 25000 }
  ],
  releaseCondition: 'milestone_approval'
});

console.log('Deal created:', deal.id);`,

    fund: `// After deal creation, generate payment link
const paymentLink = await eaas.deals.generatePaymentLink(deal.id, {
  returnUrl: 'https://yourplatform.com/payment-success',
  cancelUrl: 'https://yourplatform.com/payment-cancelled'
});

// Redirect buyer to paymentLink.url`,

    release: `// Release a milestone
await eaas.deals.releaseMilestone(deal.id, {
  milestoneId: 'milestone_123',
  notes: 'Design approved by client'
});

// Or release full amount
await eaas.deals.releaseAll(deal.id, {
  notes: 'Project completed successfully'
});`,

    webhook: `// Express webhook handler
app.post('/webhooks/eaas', (req, res) => {
  const event = req.body;
  
  switch(event.type) {
    case 'deal.funded':
      console.log('Deal funded:', event.data.deal_id);
      // Start work notification
      break;
    case 'deal.released':
      console.log('Payment released:', event.data.amount);
      // Update order status
      break;
    case 'deal.disputed':
      console.log('Dispute raised:', event.data.reason);
      // Alert support team
      break;
  }
  
  res.json({ received: true });
});`,
};

export default function DevelopersPage() {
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
                            API Reference
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Build with <span className="gradient-text">EaaS APIs</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Integrate programmable escrow into your platform with our simple REST APIs.
                            Go from zero to production in days.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact?type=sandbox">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black">
                                    Get API Keys
                                </Button>
                            </Link>
                            <a href="https://github.com/eaas" target="_blank" rel="noopener noreferrer">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    View on GitHub
                                </Button>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Quick Start */}
            <section id="sandbox" className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Quick <span className="gradient-text">Start</span>
                        </h2>
                        <p className="text-muted-foreground">Get started in 3 simple steps</p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
                        <Card className="glass-card border-white/5">
                            <CardHeader>
                                <div className="w-10 h-10 rounded-full bg-[var(--quantum-cyan)]/20 flex items-center justify-center text-[var(--quantum-cyan)] font-bold mb-2">
                                    1
                                </div>
                                <CardTitle className="text-lg">Install SDK</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <code className="text-sm bg-black/30 px-3 py-2 rounded block font-mono text-[var(--quantum-cyan)]">
                                    npm install @eaas/sdk
                                </code>
                            </CardContent>
                        </Card>
                        <Card className="glass-card border-white/5">
                            <CardHeader>
                                <div className="w-10 h-10 rounded-full bg-[var(--quantum-cyan)]/20 flex items-center justify-center text-[var(--quantum-cyan)] font-bold mb-2">
                                    2
                                </div>
                                <CardTitle className="text-lg">Configure</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <code className="text-sm bg-black/30 px-3 py-2 rounded block font-mono text-[var(--quantum-cyan)]">
                                    EAAS_API_KEY=sk_test_xxx
                                </code>
                            </CardContent>
                        </Card>
                        <Card className="glass-card border-white/5">
                            <CardHeader>
                                <div className="w-10 h-10 rounded-full bg-[var(--quantum-cyan)]/20 flex items-center justify-center text-[var(--quantum-cyan)] font-bold mb-2">
                                    3
                                </div>
                                <CardTitle className="text-lg">Create Deal</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <code className="text-sm bg-black/30 px-3 py-2 rounded block font-mono text-[var(--quantum-cyan)]">
                                    eaas.deals.create(...)
                                </code>
                            </CardContent>
                        </Card>
                    </div>

                    {/* SDKs */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {sdks.map((sdk) => (
                            <Badge
                                key={sdk.name}
                                variant={sdk.status === 'Available' ? 'default' : 'secondary'}
                                className={sdk.status === 'Available' ? 'bg-[var(--quantum-cyan)]/20 border border-[var(--quantum-cyan)]/30 text-[var(--quantum-cyan)]' : ''}
                            >
                                {sdk.icon} {sdk.name} - {sdk.status}
                            </Badge>
                        ))}
                    </div>
                </div>
            </section>

            {/* Code Examples */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Code <span className="gradient-text">Examples</span>
                        </h2>
                    </motion.div>

                    <Tabs defaultValue="create" className="max-w-4xl mx-auto">
                        <TabsList className="grid w-full grid-cols-4 gap-2 bg-transparent h-auto mb-8">
                            <TabsTrigger value="create" className="data-[state=active]:bg-[var(--quantum-cyan)]/10 data-[state=active]:border-[var(--quantum-cyan)]/30 border border-white/10">
                                Create Deal
                            </TabsTrigger>
                            <TabsTrigger value="fund" className="data-[state=active]:bg-[var(--quantum-cyan)]/10 data-[state=active]:border-[var(--quantum-cyan)]/30 border border-white/10">
                                Fund Deal
                            </TabsTrigger>
                            <TabsTrigger value="release" className="data-[state=active]:bg-[var(--quantum-cyan)]/10 data-[state=active]:border-[var(--quantum-cyan)]/30 border border-white/10">
                                Release
                            </TabsTrigger>
                            <TabsTrigger value="webhook" className="data-[state=active]:bg-[var(--quantum-cyan)]/10 data-[state=active]:border-[var(--quantum-cyan)]/30 border border-white/10">
                                Webhooks
                            </TabsTrigger>
                        </TabsList>

                        {Object.entries(codeExamples).map(([key, code]) => (
                            <TabsContent key={key} value={key}>
                                <Card className="glass-card border-white/5">
                                    <CardContent className="pt-6">
                                        <pre className="overflow-x-auto text-sm font-mono p-4 bg-black/50 rounded-lg text-[var(--quantum-cyan)]">
                                            {code}
                                        </pre>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </section>

            {/* API Reference */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            API <span className="gradient-text">Endpoints</span>
                        </h2>
                    </motion.div>

                    <div className="max-w-3xl mx-auto space-y-3">
                        {endpoints.map((endpoint) => (
                            <Card key={endpoint.path} className="glass-card border-white/5">
                                <CardContent className="flex items-center gap-4 py-4">
                                    <Badge className={`${endpoint.methodColor} text-white font-mono`}>
                                        {endpoint.method}
                                    </Badge>
                                    <code className="font-mono text-sm text-foreground">{endpoint.path}</code>
                                    <span className="text-muted-foreground text-sm ml-auto hidden md:block">
                                        {endpoint.description}
                                    </span>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Webhooks */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Webhook <span className="gradient-text">Events</span>
                            </h2>
                            <p className="text-muted-foreground mb-6">
                                Stay synchronized with real-time webhook notifications for all deal events.
                            </p>
                            <div className="space-y-3">
                                {webhookEvents.map((event) => (
                                    <div key={event} className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[var(--quantum-green)]" />
                                        <code className="font-mono text-sm">{event}</code>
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
                                    <CardTitle className="text-lg">Webhook Payload</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <pre className="overflow-x-auto text-xs font-mono p-4 bg-black/50 rounded-lg text-[var(--quantum-cyan)]">
                                        {`{
  "id": "evt_123abc",
  "type": "deal.funded",
  "created_at": "2024-01-15T10:30:00Z",
  "data": {
    "deal_id": "deal_xyz",
    "amount": 150000,
    "funded_by": "buyer@example.com"
  }
}`}
                                    </pre>
                                </CardContent>
                            </Card>
                        </motion.div>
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
                            Ready to <span className="gradient-text">Start Building</span>?
                        </h2>
                        <p className="text-xl text-muted-foreground mb-8">
                            Get sandbox access instantly
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact?type=sandbox">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black">
                                    Get Free Sandbox Access
                                </Button>
                            </Link>
                            <Link href="/founders-1000">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    Join Founder&apos;s 1000
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
