'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useState } from 'react';
import { toast } from 'sonner';

const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const contactReasons = [
    { value: 'integration', label: 'Platform Integration' },
    { value: 'founders-1000', label: "Founder's 1000 Application" },
    { value: 'demo', label: 'Request Demo' },
    { value: 'partnership', label: 'Partnership Inquiry' },
    { value: 'support', label: 'Technical Support' },
    { value: 'other', label: 'Other' },
];

const verticals = [
    'B2B Marketplace',
    'Freelance/Gig Platform',
    'Real Estate/PropTech',
    'Logistics/E-commerce',
    'SaaS/Subscription',
    'Other',
];

const transactionVolumes = [
    'Less than 100/month',
    '100 - 1,000/month',
    '1,000 - 10,000/month',
    '10,000 - 100,000/month',
    'More than 100,000/month',
];

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        reason: '',
        vertical: '',
        volume: '',
        message: '',
        newsletter: false,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        toast.success('Message sent successfully!', {
            description: "We'll get back to you within 24 hours.",
        });

        setIsSubmitting(false);
        setFormData({
            name: '',
            email: '',
            company: '',
            reason: '',
            vertical: '',
            volume: '',
            message: '',
            newsletter: false,
        });
    };

    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="section-padding pb-8">
                <div className="container-custom">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={fadeInUp}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <Badge variant="outline" className="mb-6 border-[var(--quantum-cyan)]/30 text-[var(--quantum-cyan)]">
                            Get Started
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Let&apos;s Build <span className="gradient-text">Trust Together</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                            Ready to integrate programmable escrow? Fill out the form below and our team
                            will reach out within 24 hours.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="section-padding pt-8">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-2"
                        >
                            <Card className="glass-card border-white/5">
                                <CardHeader>
                                    <CardTitle>Contact Us</CardTitle>
                                    <CardDescription>Tell us about your platform and needs</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Basic Info */}
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">Name *</Label>
                                                <Input
                                                    id="name"
                                                    placeholder="Your name"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    required
                                                    className="bg-white/5 border-white/10 focus:border-[var(--quantum-cyan)]"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email *</Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="you@company.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    required
                                                    className="bg-white/5 border-white/10 focus:border-[var(--quantum-cyan)]"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="company">Company *</Label>
                                            <Input
                                                id="company"
                                                placeholder="Your company name"
                                                value={formData.company}
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                                required
                                                className="bg-white/5 border-white/10 focus:border-[var(--quantum-cyan)]"
                                            />
                                        </div>

                                        {/* Reason for Contact */}
                                        <div className="space-y-3">
                                            <Label>What brings you here? *</Label>
                                            <RadioGroup
                                                value={formData.reason}
                                                onValueChange={(value) => setFormData({ ...formData, reason: value })}
                                                className="grid grid-cols-2 md:grid-cols-3 gap-3"
                                            >
                                                {contactReasons.map((reason) => (
                                                    <div key={reason.value} className="flex items-center space-x-2">
                                                        <RadioGroupItem value={reason.value} id={reason.value} />
                                                        <Label htmlFor={reason.value} className="text-sm cursor-pointer">
                                                            {reason.label}
                                                        </Label>
                                                    </div>
                                                ))}
                                            </RadioGroup>
                                        </div>

                                        <Separator className="bg-white/10" />

                                        {/* Platform Details */}
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="vertical">Industry Vertical</Label>
                                                <Select
                                                    value={formData.vertical}
                                                    onValueChange={(value) => setFormData({ ...formData, vertical: value })}
                                                >
                                                    <SelectTrigger className="bg-white/5 border-white/10">
                                                        <SelectValue placeholder="Select your vertical" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {verticals.map((v) => (
                                                            <SelectItem key={v} value={v.toLowerCase().replace(/\//g, '-')}>
                                                                {v}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="volume">Transaction Volume</Label>
                                                <Select
                                                    value={formData.volume}
                                                    onValueChange={(value) => setFormData({ ...formData, volume: value })}
                                                >
                                                    <SelectTrigger className="bg-white/5 border-white/10">
                                                        <SelectValue placeholder="Monthly transactions" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {transactionVolumes.map((v) => (
                                                            <SelectItem key={v} value={v.toLowerCase().replace(/\s+/g, '-')}>
                                                                {v}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div className="space-y-2">
                                            <Label htmlFor="message">Message</Label>
                                            <Textarea
                                                id="message"
                                                placeholder="Tell us more about your platform and use case..."
                                                rows={4}
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                className="bg-white/5 border-white/10 focus:border-[var(--quantum-cyan)]"
                                            />
                                        </div>

                                        {/* Newsletter */}
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="newsletter"
                                                checked={formData.newsletter}
                                                onCheckedChange={(checked) =>
                                                    setFormData({ ...formData, newsletter: checked as boolean })
                                                }
                                            />
                                            <Label htmlFor="newsletter" className="text-sm text-muted-foreground cursor-pointer">
                                                Keep me updated on product news and industry insights
                                            </Label>
                                        </div>

                                        {/* Submit */}
                                        <Button
                                            type="submit"
                                            size="lg"
                                            disabled={isSubmitting}
                                            className="w-full bg-[var(--quantum-cyan)] text-black hover:bg-[var(--quantum-cyan)]/90"
                                        >
                                            {isSubmitting ? 'Sending...' : 'Send Message'}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <Card className="glass-card border-white/5">
                                <CardHeader>
                                    <CardTitle className="text-lg">Quick Response</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[var(--quantum-cyan)]/20 flex items-center justify-center">
                                            ⏱️
                                        </div>
                                        <div>
                                            <div className="font-medium">24-hour Response</div>
                                            <div className="text-sm text-muted-foreground">Usually faster</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="glass-card border-white/5">
                                <CardHeader>
                                    <CardTitle className="text-lg">Email</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <a
                                        href="mailto:hello@eaas.io"
                                        className="text-[var(--quantum-cyan)] hover:underline"
                                    >
                                        hello@eaas.io
                                    </a>
                                </CardContent>
                            </Card>

                            <Card className="glass-card border-white/5">
                                <CardHeader>
                                    <CardTitle className="text-lg">For Developers</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <a
                                        href="/developers"
                                        className="block text-[var(--quantum-cyan)] hover:underline"
                                    >
                                        📚 API Documentation
                                    </a>
                                    <a
                                        href="https://github.com/eaas"
                                        className="block text-[var(--quantum-cyan)] hover:underline"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        🐙 GitHub SDKs
                                    </a>
                                    <a
                                        href="/developers#sandbox"
                                        className="block text-[var(--quantum-cyan)] hover:underline"
                                    >
                                        🧪 Sandbox Environment
                                    </a>
                                </CardContent>
                            </Card>

                            <Card className="glass-card border-[var(--quantum-gold)]/20">
                                <CardContent className="pt-6">
                                    <Badge
                                        variant="outline"
                                        className="mb-3 border-[var(--quantum-gold)]/30 text-[var(--quantum-gold)]"
                                    >
                                        Special Program
                                    </Badge>
                                    <h3 className="font-semibold mb-2">Founder&apos;s 1000</h3>
                                    <p className="text-sm text-muted-foreground mb-4">
                                        Qualify for 0% take rate for 2 years
                                    </p>
                                    <a href="/founders-1000" className="text-sm text-[var(--quantum-gold)] hover:underline">
                                        Learn more →
                                    </a>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
