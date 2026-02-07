'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const benefits = [
    {
        title: '0% Take Rate for 2 Years',
        description: 'Zero platform fees on transactions. Keep 100% of your margin.',
        icon: '💰',
    },
    {
        title: 'Priority Support',
        description: 'Dedicated Slack channel with 4-hour response SLA.',
        icon: '🚀',
    },
    {
        title: 'Early Feature Access',
        description: 'Beta access to new features before general release.',
        icon: '✨',
    },
    {
        title: 'Co-Marketing',
        description: 'Featured case study and joint press release.',
        icon: '📢',
    },
];

const eligibility = [
    'Registered business entity (Pvt Ltd, LLP, or equivalent)',
    'Minimum 100 monthly transactions (or credible projection)',
    'Clear use case for escrow/trust services',
    'Pass compliance review (KYB, AML checks)',
    'Commit to integration within 90 days',
];

const programTerms = [
    {
        question: 'How long does the 0% take rate last?',
        answer: 'The 0% take rate applies for 2 years from your go-live date, or until you reach ₹100 Cr in annual GTV, whichever comes first. After that, you transition to our standard pricing (0.5% - 1.5% take rate).',
    },
    {
        question: 'Is there a catch?',
        answer: "No hidden terms. The only requirements are: (1) Complete integration within 90 days of acceptance, (2) Maintain minimum 50 monthly transactions, (3) Provide a case study/testimonial after 6 months. If you don't meet usage minimums, we may transition you to standard pricing early.",
    },
    {
        question: "Why are you offering this?",
        answer: "We're building trust infrastructure for Digital India. The Founder's 1000 program helps us: (1) Rapidly validate product-market fit across verticals, (2) Build network effects and market presence, (3) Generate case studies and references. We believe the long-term value of early adopters far exceeds short-term revenue.",
    },
    {
        question: 'What happens after the program ends?',
        answer: 'After 2 years (or on reaching ₹100 Cr GTV), you transition to our standard pricing. As a Founder\'s 1000 alumni, you get: (1) Grandfather pricing at the lower end of our range, (2) Continued priority support, (3) Lifetime "founding partner" recognition.',
    },
];

const timeline = [
    { step: 1, title: 'Apply', description: 'Submit application with business details', time: 'Day 1' },
    { step: 2, title: 'Review', description: 'We review eligibility and use case', time: 'Days 2-5' },
    { step: 3, title: 'Onboard', description: 'Sign agreement, get sandbox access', time: 'Days 6-8' },
    { step: 4, title: 'Integrate', description: 'Complete API integration', time: '2-4 weeks' },
    { step: 5, title: 'Go Live', description: 'Launch with 0% take rate', time: 'Day 30-90' },
];

export default function Founders1000Page() {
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
                        <Badge
                            variant="outline"
                            className="mb-6 border-[var(--quantum-gold)]/50 text-[var(--quantum-gold)] bg-[var(--quantum-gold)]/10"
                        >
                            Limited to 1,000 Customers
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            <span className="gradient-text-gold">Founder&apos;s 1000</span> Program
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                            0% take rate for 2 years. Build trust infrastructure into your platform
                            without impacting your unit economics.
                        </p>

                        {/* Progress */}
                        <div className="max-w-md mx-auto mb-8">
                            <div className="flex justify-between text-sm text-muted-foreground mb-2">
                                <span>Spots Remaining</span>
                                <span className="text-[var(--quantum-gold)]">153 / 1,000</span>
                            </div>
                            <Progress value={84.7} className="h-3" />
                            <p className="text-xs text-muted-foreground mt-2">847 spots already claimed</p>
                        </div>

                        <Link href="/contact?program=founders-1000">
                            <Button
                                size="lg"
                                className="bg-gradient-to-r from-[var(--quantum-gold)] to-orange-500 text-black hover:opacity-90 text-lg px-8"
                            >
                                Apply Now
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Program <span className="gradient-text-gold">Benefits</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Everything included for Founder&apos;s 1000 members
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={benefit.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="glass-card border-[var(--quantum-gold)]/20 h-full text-center hover:border-[var(--quantum-gold)]/40 transition-colors">
                                    <CardHeader>
                                        <div className="text-4xl mb-4">{benefit.icon}</div>
                                        <CardTitle className="text-lg">{benefit.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription>{benefit.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            How It <span className="gradient-text">Works</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-5 gap-4 max-w-5xl mx-auto">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative"
                            >
                                <Card className="glass-card border-white/5 h-full">
                                    <CardHeader className="pb-2">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--quantum-gold)] to-orange-500 flex items-center justify-center text-black font-bold">
                                                {item.step}
                                            </div>
                                            <Badge variant="outline" className="text-xs">{item.time}</Badge>
                                        </div>
                                        <CardTitle className="text-base">{item.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-xs">{item.description}</CardDescription>
                                    </CardContent>
                                </Card>
                                {index < timeline.length - 1 && (
                                    <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-[var(--quantum-gold)] to-transparent" />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Eligibility <span className="gradient-text-gold">Requirements</span>
                            </h2>
                            <p className="text-lg text-muted-foreground mb-8">
                                The Founder&apos;s 1000 program is designed for serious platforms ready to
                                integrate trust infrastructure. Here&apos;s what we look for:
                            </p>

                            <div className="space-y-4">
                                {eligibility.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-start gap-3"
                                    >
                                        <Checkbox checked disabled className="mt-1 data-[state=checked]:bg-[var(--quantum-gold)] data-[state=checked]:border-[var(--quantum-gold)]" />
                                        <span>{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="glass-card border-[var(--quantum-gold)]/20">
                                <CardHeader>
                                    <CardTitle>Quick Self-Assessment</CardTitle>
                                    <CardDescription>Check if you&apos;re a good fit</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                        <div className="w-2 h-2 rounded-full bg-[var(--quantum-green)]" />
                                        <span className="text-sm">Do you process transactions between parties?</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                        <div className="w-2 h-2 rounded-full bg-[var(--quantum-green)]" />
                                        <span className="text-sm">Would trust/escrow reduce disputes or fraud?</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                        <div className="w-2 h-2 rounded-full bg-[var(--quantum-green)]" />
                                        <span className="text-sm">Do you have engineering capacity to integrate APIs?</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                        <div className="w-2 h-2 rounded-full bg-[var(--quantum-green)]" />
                                        <span className="text-sm">Are you ready to go live within 90 days?</span>
                                    </div>
                                    <Separator className="bg-white/10" />
                                    <p className="text-sm text-muted-foreground">
                                        If you answered yes to all, you&apos;re likely a great fit!
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Program <span className="gradient-text-gold">FAQ</span>
                        </h2>
                    </motion.div>

                    <div className="max-w-3xl mx-auto">
                        <Accordion type="single" collapsible className="space-y-4">
                            {programTerms.map((item, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="glass-card border border-[var(--quantum-gold)]/20 rounded-lg px-6"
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
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-[#0a0a12]/50">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="gradient-border p-8 md:p-12 lg:p-16 text-center relative overflow-hidden"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Ready to <span className="gradient-text-gold">Join</span>?
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
                            Only 153 spots remaining. Apply now to secure your place in the Founder&apos;s 1000.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact?program=founders-1000">
                                <Button
                                    size="lg"
                                    className="bg-gradient-to-r from-[var(--quantum-gold)] to-orange-500 text-black hover:opacity-90"
                                >
                                    Apply for Founder&apos;s 1000
                                </Button>
                            </Link>
                            <Link href="/faq">
                                <Button size="lg" variant="outline" className="border-white/20">
                                    More Questions?
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
