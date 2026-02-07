'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Stats data
const stats = [
  { value: '₹15,000 Cr', label: 'Trust Gap Addressed', description: 'Annual digital commerce trust deficit in India' },
  { value: '4,500+', label: 'Target Clients', description: 'Platforms to onboard by Year 5' },
  { value: '99.99%', label: 'Uptime SLA', description: 'Enterprise-grade reliability' },
  { value: '0%', label: "Founder's 1000", description: 'Take rate for first 1000 qualified customers' },
];

// Features data
const features = [
  {
    title: 'Blockchain Audit Trail',
    description: 'Immutable, cryptographically-secured transaction records on Hyperledger Besu',
    icon: '🔗',
    color: 'var(--quantum-cyan)',
  },
  {
    title: 'Bank-Grade Security',
    description: 'Virtual accounts with partner banks, HSM encryption, and multi-layer protection',
    icon: '🏦',
    color: 'var(--quantum-green)',
  },
  {
    title: 'API-First Platform',
    description: 'RESTful APIs, webhooks, and SDKs for seamless integration in days, not months',
    icon: '⚡',
    color: 'var(--quantum-purple)',
  },
  {
    title: 'TSP Model',
    description: 'Technology Service Provider model - no PA license required, lower regulatory burden',
    icon: '📋',
    color: 'var(--quantum-gold)',
  },
];

// Verticals data
const verticals = [
  {
    name: 'B2B Marketplaces',
    description: 'Secure trade transactions between businesses',
    transactions: '₹12 Lakh Cr TAM',
    href: '/verticals/b2b',
  },
  {
    name: 'Freelance & Gig',
    description: 'Milestone-based payment protection',
    transactions: '₹4 Lakh Cr TAM',
    href: '/verticals/freelance',
  },
  {
    name: 'Real Estate',
    description: 'RERA-compliant property escrow',
    transactions: '₹8 Lakh Cr TAM',
    href: '/verticals/proptech',
  },
  {
    name: 'Logistics',
    description: 'COD reconciliation & proof-of-delivery',
    transactions: '₹3 Lakh Cr TAM',
    href: '/verticals/logistics',
  },
];

// Process steps
const processSteps = [
  { step: 1, title: 'Create Deal', description: 'Define terms, milestones, and conditions via API' },
  { step: 2, title: 'Fund Escrow', description: 'Buyer deposits to secure virtual account' },
  { step: 3, title: 'Conditions Met', description: 'Seller delivers, buyer confirms satisfaction' },
  { step: 4, title: 'Release Funds', description: 'Automatic or approved release to seller' },
];

// Case studies
const caseStudies = [
  {
    company: 'TradeConnect',
    industry: 'B2B Marketplace',
    result: '47% reduction in payment disputes',
    description: 'Manufacturing trade platform serving 3,000+ SMEs',
  },
  {
    company: 'TalentBridge',
    industry: 'Freelance Platform',
    result: '32% increase in project completion',
    description: 'IT services marketplace with milestone-based payments',
  },
  {
    company: 'Horizon Estates',
    industry: 'PropTech',
    result: '₹450 Cr managed in first year',
    description: 'Premium real estate platform with RERA compliance',
  },
];

// FAQ items
const faqItems = [
  {
    question: 'How does EaaS differ from traditional escrow services?',
    answer: 'Unlike traditional escrow which requires manual processes and high minimums, EaaS provides API-first, automated escrow with blockchain audit trails, real-time tracking, and no minimum transaction amounts.',
  },
  {
    question: 'What is the Founder\'s 1000 program?',
    answer: 'The Founder\'s 1000 program offers 0% take rate (zero platform fees) for the first 1,000 qualified customers for 2 years. This allows you to integrate trust infrastructure without impacting your unit economics.',
  },
  {
    question: 'Do you require a Payment Aggregator license?',
    answer: 'No. We operate under the Technology Service Provider (TSP) model, partnering with licensed banks who custody the funds. This means lower regulatory burden and faster go-to-market for our platform partners.',
  },
  {
    question: 'How long does integration take?',
    answer: 'Most platforms integrate within 2-4 weeks using our REST APIs and SDKs. We provide sandbox environments, comprehensive documentation, and dedicated integration support.',
  },
];

export default function HomePage() {
  return (
    <TooltipProvider>
      <div className="relative">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center overflow-hidden py-20">
          {/* Background Image Overlay */}
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              backgroundImage: 'url("/quantum-bg.png")',
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              filter: 'blur(0.5px)',
              maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
            }}
          />
          <div className="container-custom relative z-10">
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div variants={fadeInUp}>
                <Badge
                  variant="outline"
                  className="mb-6 border-[var(--quantum-cyan)]/30 text-[var(--quantum-cyan)] px-4 py-1"
                >
                  🚀 Now accepting Founder&apos;s 1000 applications
                </Badge>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              >
                <span className="gradient-text">Trust Infrastructure</span>
                <br />
                <span className="text-foreground">That Works with</span>
                <br />
                <span className="text-glow-cyan">Bank Grade Security</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
              >
                Bank-grade, blockchain-secured Escrow-as-a-Service. The definitive trust layer
                for Digital India&apos;s commerce ecosystem.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="pulse-glow bg-[var(--quantum-cyan)] text-black hover:bg-[var(--quantum-cyan)]/90 text-lg px-8"
                  >
                    Start Free Integration
                  </Button>
                </Link>
                <Link href="/platform">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/20 hover:bg-white/5 text-lg px-8"
                  >
                    See How It Works
                  </Button>
                </Link>
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-12 flex flex-wrap justify-center gap-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-[var(--quantum-green)]" />
                  No PA License Required
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-[var(--quantum-cyan)]" />
                  Bank-Grade Security
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-[var(--quantum-purple)]" />
                  Blockchain Audit Trail
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-3 bg-[var(--quantum-cyan)] rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="section-padding border-y border-white/5">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {stats.map((stat, index) => (
                <HoverCard key={stat.label}>
                  <HoverCardTrigger asChild>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center cursor-pointer group"
                    >
                      <div className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-2 group-hover:scale-105 transition-transform">
                        {stat.value}
                      </div>
                      <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-80 bg-[var(--popover)] border-white/10">
                    <p className="text-sm text-muted-foreground">{stat.description}</p>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </motion.div>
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
              <Badge variant="outline" className="mb-4 border-[var(--quantum-green)]/30 text-[var(--quantum-green)]">
                Why EaaS
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                <span className="gradient-text">Programmable Trust</span> for Every Transaction
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Enterprise-grade escrow infrastructure that integrates in days, not months.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card border-white/5 hover:border-white/10 transition-colors h-full group">
                    <CardHeader>
                      <div
                        className="text-4xl mb-4 group-hover:scale-110 transition-transform"
                        style={{ filter: `drop-shadow(0 0 10px ${feature.color})` }}
                      >
                        {feature.icon}
                      </div>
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

        {/* How It Works Section */}
        <section className="section-padding bg-[#0a0a12]/50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-4 border-[var(--quantum-purple)]/30 text-[var(--quantum-purple)]">
                How It Works
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Four Steps to <span className="gradient-text">Secure Commerce</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Simple API integration, powerful trust mechanics
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                >
                  <Card className="glass-card border-white/5 h-full">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--quantum-cyan)] to-[var(--quantum-green)] flex items-center justify-center text-black font-bold text-xl mb-4">
                        {step.step}
                      </div>
                      <CardTitle>{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{step.description}</CardDescription>
                    </CardContent>
                  </Card>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[var(--quantum-cyan)] to-transparent" />
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <Link href="/platform">
                <Button variant="outline" className="border-[var(--quantum-cyan)]/30 hover:bg-[var(--quantum-cyan)]/10">
                  Learn More About Our Platform
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Verticals Section */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-4 border-[var(--quantum-gold)]/30 text-[var(--quantum-gold)]">
                Industry Solutions
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Built for <span className="gradient-text">Your Vertical</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Specialized escrow solutions for diverse industries
              </p>
            </motion.div>

            <Tabs defaultValue="b2b" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 gap-2 bg-transparent h-auto mb-8">
                {verticals.map((vertical) => (
                  <TabsTrigger
                    key={vertical.name}
                    value={vertical.name.toLowerCase().replace(/\s+/g, '-').replace('&', '')}
                    className="data-[state=active]:bg-[var(--quantum-cyan)]/10 data-[state=active]:border-[var(--quantum-cyan)]/30 border border-white/10 py-3"
                  >
                    {vertical.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              {verticals.map((vertical) => (
                <TabsContent
                  key={vertical.name}
                  value={vertical.name.toLowerCase().replace(/\s+/g, '-').replace('&', '')}
                >
                  <Card className="glass-card border-white/5">
                    <CardHeader>
                      <CardTitle className="text-2xl">{vertical.name}</CardTitle>
                      <CardDescription>{vertical.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <div className="text-3xl font-bold gradient-text">{vertical.transactions}</div>
                        <p className="text-sm text-muted-foreground">Total Addressable Market</p>
                      </div>
                      <Link href={vertical.href}>
                        <Button className="bg-[var(--quantum-cyan)] text-black hover:bg-[var(--quantum-cyan)]/90">
                          Explore {vertical.name}
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Case Studies Carousel */}
        <section className="section-padding bg-[#0a0a12]/50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-4 border-[var(--quantum-cyan)]/30 text-[var(--quantum-cyan)]">
                Success Stories
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Trusted by <span className="gradient-text">Industry Leaders</span>
              </h2>
            </motion.div>

            <Carousel className="w-full max-w-4xl mx-auto">
              <CarouselContent>
                {caseStudies.map((study, index) => (
                  <CarouselItem key={index}>
                    <Card className="glass-card border-white/5 mx-4">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-2xl mb-2">{study.company}</CardTitle>
                            <Badge variant="secondary">{study.industry}</Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold gradient-text mb-4">{study.result}</div>
                        <p className="text-muted-foreground">{study.description}</p>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0 bg-[var(--background)] border-white/10" />
              <CarouselNext className="right-0 bg-[var(--background)] border-white/10" />
            </Carousel>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <Link href="/about">
                <Button variant="outline" className="border-white/20">
                  Learn More About Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Founder's 1000 CTA Section */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="gradient-border p-8 md:p-12 lg:p-16 text-center relative overflow-hidden"
            >
              <Badge variant="outline" className="mb-6 border-[var(--quantum-gold)]/50 text-[var(--quantum-gold)] bg-[var(--quantum-gold)]/10">
                Limited to 1,000 Customers
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                <span className="gradient-text-gold">Founder&apos;s 1000</span> Program
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
                <span className="text-[var(--quantum-gold)] font-semibold">0% take rate</span> for 2 years.
                Build without compromise. Scale without limits.
              </p>
              <div className="mb-8">
                <div className="flex justify-between text-sm text-muted-foreground mb-2 max-w-md mx-auto">
                  <span>Spots Claimed</span>
                  <span>847 / 1,000</span>
                </div>
                <Progress value={84.7} className="max-w-md mx-auto h-2" />
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/founders-1000">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[var(--quantum-gold)] to-orange-500 text-black hover:opacity-90"
                  >
                    Apply for Founder&apos;s 1000
                  </Button>
                </Link>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button size="lg" variant="outline" className="border-white/20">
                      Check Eligibility
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Must be a registered platform with 100+ monthly transactions</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-[#0a0a12]/50">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-4 border-[var(--quantum-green)]/30 text-[var(--quantum-green)]">
                FAQ
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Common <span className="gradient-text">Questions</span>
              </h2>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqItems.map((item, index) => (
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

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <Link href="/faq">
                <Button variant="outline" className="border-white/20">
                  View All FAQ
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section-padding">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Ready to Build <span className="gradient-text">Trust</span>?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Join the platforms transforming digital commerce with programmable escrow.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="pulse-glow bg-[var(--quantum-cyan)] text-black hover:bg-[var(--quantum-cyan)]/90 text-lg px-8"
                  >
                    Get Started Free
                  </Button>
                </Link>
                <Link href="/developers">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/20 hover:bg-white/5 text-lg px-8"
                  >
                    View API Docs
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </TooltipProvider>
  );
}
