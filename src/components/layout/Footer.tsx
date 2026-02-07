import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

const footerLinks = {
    platform: [
        { name: 'How It Works', href: '/platform' },
        { name: 'Technology', href: '/technology' },
        { name: 'API & Developers', href: '/developers' },
    ],
    solutions: [
        { name: 'B2B Marketplaces', href: '/verticals/b2b' },
        { name: 'Freelance & Gig', href: '/verticals/freelance' },
        { name: 'Real Estate', href: '/verticals/proptech' },
        { name: 'Logistics', href: '/verticals/logistics' },
    ],
    company: [
        { name: 'About', href: '/about' },
        { name: "Founder's 1000", href: '/founders-1000' },
        { name: 'Contact', href: '/contact' },
    ],
    resources: [
        { name: 'FAQ', href: '/faq' },
    ],
};

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-[#030712]/80 backdrop-blur-sm">
            <div className="container-custom section-padding">
                {/* Main footer content */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--quantum-cyan)] to-[var(--quantum-green)] flex items-center justify-center">
                                <span className="text-lg font-bold text-black">E</span>
                            </div>
                            <span className="text-xl font-bold gradient-text">EaaS</span>
                        </Link>
                        <p className="text-muted-foreground text-sm mb-4">
                            The Trust Infrastructure for Digital India. Bank-grade, blockchain-secured
                            Escrow-as-a-Service.
                        </p>
                        <div className="flex items-center gap-2">
                            <Badge variant="outline" className="border-[var(--quantum-cyan)]/30 text-[var(--quantum-cyan)]">
                                ISO 27001
                            </Badge>
                            <Badge variant="outline" className="border-[var(--quantum-green)]/30 text-[var(--quantum-green)]">
                                SOC 2
                            </Badge>
                        </div>
                    </div>

                    {/* Platform Links */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Platform</h4>
                        <ul className="space-y-3">
                            {footerLinks.platform.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-[var(--quantum-cyan)] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Solutions Links */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Solutions</h4>
                        <ul className="space-y-3">
                            {footerLinks.solutions.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-[var(--quantum-cyan)] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-[var(--quantum-cyan)] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources Links */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Resources</h4>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-[var(--quantum-cyan)] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <Separator className="my-8 bg-white/10" />

                {/* Bottom bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} EaaS Trust Infrastructure. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-xs text-muted-foreground flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[var(--quantum-green)] animate-pulse" />
                            All systems operational
                        </span>
                        <Link
                            href="/privacy"
                            className="text-sm text-muted-foreground hover:text-[var(--quantum-cyan)]"
                        >
                            Privacy
                        </Link>
                        <Link
                            href="/terms"
                            className="text-sm text-muted-foreground hover:text-[var(--quantum-cyan)]"
                        >
                            Terms
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
