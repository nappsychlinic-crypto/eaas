'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const faqCategories = [
    {
        name: 'General',
        questions: [
            {
                question: 'What is EaaS (Escrow-as-a-Service)?',
                answer: 'EaaS is a programmable trust infrastructure that enables platforms to embed bank-grade, blockchain-secured escrow into their transactions via simple APIs. It acts as a neutral third-party that holds funds until predefined conditions are met, protecting both buyers and sellers in digital commerce.',
            },
            {
                question: 'How does EaaS differ from traditional escrow services?',
                answer: 'Unlike traditional escrow which requires manual processes, high minimums, and lengthy setup times, EaaS provides: (1) API-first integration in days, not months, (2) No minimum transaction amounts, (3) Real-time tracking and webhooks, (4) Blockchain-backed audit trails, (5) Automated condition-based releases.',
            },
            {
                question: 'What types of transactions can EaaS handle?',
                answer: 'EaaS supports a wide range of transaction types including: B2B trade transactions, freelance/gig payments with milestones, real estate escrow (RERA-compliant), logistics COD reconciliation, service contracts, digital product deliveries, and custom escrow flows for any use case.',
            },
            {
                question: 'Is EaaS available only in India?',
                answer: 'Currently, EaaS is focused on the Indian market with INR transactions. We have plans to expand to GIFT City for cross-border transactions and eventually to other markets. Contact us if you have international requirements.',
            },
        ],
    },
    {
        name: 'Technical',
        questions: [
            {
                question: 'How do I integrate EaaS into my platform?',
                answer: 'Integration is done via our REST APIs and SDKs (Node.js, Python). The typical process is: (1) Sign up for sandbox access, (2) Integrate our APIs for deal creation, funding, and release, (3) Implement webhooks for real-time updates, (4) Test in sandbox, (5) Go live with production credentials. Most platforms complete integration in 2-4 weeks.',
            },
            {
                question: 'What blockchain technology powers EaaS?',
                answer: 'We use Hyperledger Besu, an enterprise-grade permissioned blockchain with IBFT 2.0 consensus. It provides: 2-second block times, EVM-compatible smart contracts, privacy groups for confidential transactions, and our proprietary Tri-State Validation system for cryptographic accountability.',
            },
            {
                question: 'What is the Tri-State Validation system?',
                answer: 'Our Tri-State Validation system records three cryptographic states for every transaction: (1) Intent - the agreed terms and conditions, (2) Execution - all state changes as the deal progresses, (3) Verification - final validation and seal. This creates an immutable, legally-admissible audit trail.',
            },
            {
                question: 'What security certifications do you have?',
                answer: 'We are pursuing ISO 27001 certification (expected 2024) and SOC 2 Type II (planned 2025). We conduct quarterly VAPT (Vulnerability Assessment and Penetration Testing) by third-party auditors. All data is encrypted at rest (AES-256) and in transit (TLS 1.3).',
            },
            {
                question: 'What is your uptime SLA?',
                answer: 'We offer a 99.99% uptime SLA for production environments. Our infrastructure is deployed on AWS with multi-AZ redundancy, and we have a disaster recovery setup with RPO < 15 minutes and RTO < 4 hours.',
            },
        ],
    },
    {
        name: 'Business',
        questions: [
            {
                question: 'What is the pricing model?',
                answer: 'Our standard pricing includes: (1) Transaction take-rate of 0.5% - 1.5% of GTV (Gross Transaction Value), (2) Minimum fee of ₹40 per transaction, (3) Optional platform subscriptions for enterprise features (₹50K - ₹5L/month). Custom pricing is available for high-volume platforms.',
            },
            {
                question: "What is the Founder's 1000 program?",
                answer: "The Founder's 1000 program offers 0% take rate (zero platform fees) for the first 1,000 qualified customers for 2 years. Eligibility requires: registered business entity, minimum 100 monthly transactions (or projection), and passing our compliance review. This allows you to integrate trust infrastructure without impacting unit economics.",
            },
            {
                question: 'How long does onboarding take?',
                answer: 'Typical onboarding timeline: (1) API integration: 1-2 days, (2) Sandbox testing: 3-5 days, (3) Compliance review: 2-3 days, (4) Go-live: 1 day. Total: 2-4 weeks for most platforms. Enterprise integrations with custom requirements may take longer.',
            },
            {
                question: 'Do you offer dedicated support?',
                answer: 'Yes, we offer tiered support: (1) Standard: Email support with 24-hour response, (2) Professional: Slack channel with 4-hour response, (3) Enterprise: Dedicated account manager, 1-hour response SLA, and quarterly business reviews.',
            },
        ],
    },
    {
        name: 'Legal & Compliance',
        questions: [
            {
                question: 'Does EaaS require a Payment Aggregator (PA) license?',
                answer: 'No. EaaS operates under the Technology Service Provider (TSP) model. Our partner banks hold the funds and are the licensed entities. We provide the technology layer. This means: (1) Lower regulatory burden for you, (2) Faster go-to-market, (3) No need to obtain your own PA license for escrow functionality.',
            },
            {
                question: 'How does the tripartite agreement work?',
                answer: 'The legal structure involves three parties: (1) Partner Bank - the licensed entity that custodies funds, (2) EaaS - the Technology Service Provider managing the platform, (3) Your Platform - the end customer. This creates clear legal separation and regulatory compliance.',
            },
            {
                question: 'Is the blockchain audit trail legally admissible?',
                answer: 'Yes. Our blockchain records are designed to be admissible under the Indian Evidence Act (Section 65B of the IT Act). We provide certificate generation for legal proceedings, and our Tri-State Validation creates cryptographic proof of all transaction states.',
            },
            {
                question: 'How do you handle disputes?',
                answer: 'Our platform includes built-in dispute resolution: (1) Automated evidence collection from blockchain records, (2) Escalation workflows with configurable timelines, (3) Optional third-party arbitrator integration, (4) Admin dashboard for dispute management. Most disputes are resolved within 7 days.',
            },
            {
                question: 'Are you DPDP Act compliant?',
                answer: 'Yes, we are compliant with the Digital Personal Data Protection Act, 2023. This includes: data minimization, consent management, purpose limitation, user rights (access, correction, erasure), and breach notification protocols.',
            },
        ],
    },
    {
        name: 'Investor',
        questions: [
            {
                question: 'What is the market opportunity?',
                answer: 'The total addressable market (TAM) for escrow services in India is ₹15,000+ Cr annually, spanning B2B trade (₹12 Lakh Cr), freelance economy (₹4 Lakh Cr), real estate (₹8 Lakh Cr), and logistics (₹3 Lakh Cr). Digital commerce trust deficit creates significant demand for programmable escrow.',
            },
            {
                question: 'What are the key defensibility moats?',
                answer: 'Our moats include: (1) Bank partnerships with exclusive integrations, (2) Blockchain IP and proprietary Tri-State Validation, (3) Regulatory expertise and TSP model, (4) Network effects from platform ecosystem, (5) Data assets for risk scoring and fraud detection.',
            },
            {
                question: "How does the Founder's 1000 program affect unit economics?",
                answer: "While Founder's 1000 defers take-rate revenue for early customers, it's a strategic investment: (1) Accelerates market capture, (2) Builds platform dependency and switching costs, (3) Generates float income from Day 1, (4) Creates case studies and references. We project break-even at 850 paying customers.",
            },
            {
                question: 'What is the exit strategy?',
                answer: 'Multiple exit pathways: (1) Strategic acquisition by payment giants (Razorpay, PayU, Visa), (2) Bank acquisition for fintech capability, (3) IPO as standalone trust infrastructure company, (4) PE buyout. Comparable exits: Plaid ($5.3B), Marqeta ($16B at IPO).',
            },
        ],
    },
];

export default function FAQPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');

    const filterQuestions = (category: typeof faqCategories[0]) => {
        if (!searchQuery) return category.questions;
        return category.questions.filter(
            (q) =>
                q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.answer.toLowerCase().includes(searchQuery.toLowerCase())
        );
    };

    const allQuestions = faqCategories.flatMap((cat) =>
        filterQuestions(cat).map((q) => ({ ...q, category: cat.name }))
    );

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
                            FAQ
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Frequently Asked <span className="gradient-text">Questions</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Everything you need to know about EaaS Trust Infrastructure
                        </p>

                        {/* Search */}
                        <div className="max-w-md mx-auto">
                            <Input
                                placeholder="Search questions..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-white/5 border-white/10 focus:border-[var(--quantum-cyan)]"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="section-padding pt-0">
                <div className="container-custom">
                    <Tabs defaultValue="all" className="w-full" onValueChange={setActiveCategory}>
                        <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent h-auto mb-8">
                            <TabsTrigger
                                value="all"
                                className="data-[state=active]:bg-[var(--quantum-cyan)]/10 data-[state=active]:border-[var(--quantum-cyan)]/30 border border-white/10"
                            >
                                All
                            </TabsTrigger>
                            {faqCategories.map((category) => (
                                <TabsTrigger
                                    key={category.name}
                                    value={category.name.toLowerCase()}
                                    className="data-[state=active]:bg-[var(--quantum-cyan)]/10 data-[state=active]:border-[var(--quantum-cyan)]/30 border border-white/10"
                                >
                                    {category.name}
                                </TabsTrigger>
                            ))}
                        </TabsList>

                        <TabsContent value="all">
                            <div className="max-w-3xl mx-auto">
                                <Accordion type="single" collapsible className="space-y-4">
                                    {allQuestions.map((item, index) => (
                                        <AccordionItem
                                            key={index}
                                            value={`item-${index}`}
                                            className="glass-card border border-white/5 rounded-lg px-6"
                                        >
                                            <AccordionTrigger className="text-left hover:no-underline py-6">
                                                <div>
                                                    <Badge variant="secondary" className="mb-2 text-xs">
                                                        {item.category}
                                                    </Badge>
                                                    <div>{item.question}</div>
                                                </div>
                                            </AccordionTrigger>
                                            <AccordionContent className="text-muted-foreground pb-6">
                                                {item.answer}
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </div>
                        </TabsContent>

                        {faqCategories.map((category) => (
                            <TabsContent key={category.name} value={category.name.toLowerCase()}>
                                <div className="max-w-3xl mx-auto">
                                    <Accordion type="single" collapsible className="space-y-4">
                                        {filterQuestions(category).map((item, index) => (
                                            <AccordionItem
                                                key={index}
                                                value={`item-${index}`}
                                                className="glass-card border border-white/5 rounded-lg px-6"
                                            >
                                                <AccordionTrigger className="text-left hover:no-underline py-6">
                                                    {item.question}
                                                </AccordionTrigger>
                                                <AccordionContent className="text-muted-foreground pb-6">
                                                    {item.answer}
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </div>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </section>

            {/* Still Have Questions */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Still Have <span className="gradient-text">Questions</span>?
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            Our team is here to help you understand how EaaS can work for your platform
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact">
                                <Button size="lg" className="bg-[var(--quantum-cyan)] text-black">
                                    Contact Us
                                </Button>
                            </Link>
                            <Link href="/developers">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    View API Docs
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
