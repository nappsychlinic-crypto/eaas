'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';

const navigation = {
    platform: [
        { name: 'How It Works', href: '/platform', description: 'Learn how EaaS powers trust' },
        { name: 'Technology', href: '/technology', description: 'Blockchain & security architecture' },
        { name: 'API & Developers', href: '/developers', description: 'Integration guides & SDKs' },
    ],
    solutions: [
        { name: 'B2B Marketplaces', href: '/verticals/b2b', description: 'Trust for trade platforms' },
        { name: 'Freelance & Gig', href: '/verticals/freelance', description: 'Milestone-based payments' },
        { name: 'Real Estate', href: '/verticals/proptech', description: 'RERA-compliant escrow' },
        { name: 'Logistics', href: '/verticals/logistics', description: 'COD reconciliation' },
    ],
    resources: [
        { name: 'About Us', href: '/about', description: 'Our mission & team' },
        { name: 'FAQ', href: '/faq', description: 'Common questions answered' },
        { name: 'Contact', href: '/contact', description: 'Get in touch with us' },
    ],
};

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/5">
            <nav className="container-custom flex items-center justify-between h-16 md:h-20">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--quantum-cyan)] to-[var(--quantum-green)] flex items-center justify-center">
                        <span className="text-lg font-bold text-black">E</span>
                    </div>
                    <span className="text-xl font-bold gradient-text hidden sm:block">EaaS</span>
                </Link>

                {/* Desktop Navigation */}
                <NavigationMenu className="hidden lg:flex">
                    <NavigationMenuList className="gap-1">
                        <NavigationMenuItem>
                            <NavigationMenuTrigger className="bg-transparent hover:bg-white/5">
                                Platform
                            </NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid w-[400px] gap-3 p-4 bg-[var(--popover)] border border-white/10 rounded-lg">
                                    {navigation.platform.map((item) => (
                                        <li key={item.name}>
                                            <NavigationMenuLink asChild>
                                                <Link
                                                    href={item.href}
                                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5"
                                                >
                                                    <div className="text-sm font-medium text-foreground">{item.name}</div>
                                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                        {item.description}
                                                    </p>
                                                </Link>
                                            </NavigationMenuLink>
                                        </li>
                                    ))}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>

                        <NavigationMenuItem>
                            <NavigationMenuTrigger className="bg-transparent hover:bg-white/5">
                                Solutions
                            </NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid w-[500px] gap-3 p-4 md:grid-cols-2 bg-[var(--popover)] border border-white/10 rounded-lg">
                                    {navigation.solutions.map((item) => (
                                        <li key={item.name}>
                                            <NavigationMenuLink asChild>
                                                <Link
                                                    href={item.href}
                                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5"
                                                >
                                                    <div className="text-sm font-medium text-foreground">{item.name}</div>
                                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                        {item.description}
                                                    </p>
                                                </Link>
                                            </NavigationMenuLink>
                                        </li>
                                    ))}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>

                        <NavigationMenuItem>
                            <NavigationMenuTrigger className="bg-transparent hover:bg-white/5">
                                Resources
                            </NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid w-[400px] gap-3 p-4 bg-[var(--popover)] border border-white/10 rounded-lg">
                                    {navigation.resources.map((item) => (
                                        <li key={item.name}>
                                            <NavigationMenuLink asChild>
                                                <Link
                                                    href={item.href}
                                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5"
                                                >
                                                    <div className="text-sm font-medium text-foreground">{item.name}</div>
                                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                        {item.description}
                                                    </p>
                                                </Link>
                                            </NavigationMenuLink>
                                        </li>
                                    ))}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>

                        <NavigationMenuItem>
                            <Link href="/founders-1000" legacyBehavior passHref>
                                <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-white/5 focus:bg-white/5 focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                                    <span className="gradient-text-gold font-semibold">Founder&apos;s 1000</span>
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>

                {/* Desktop CTA */}
                <div className="hidden lg:flex items-center gap-4">
                    <Link href="/about">
                        <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                            About
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button className="pulse-glow bg-[var(--quantum-cyan)] text-black hover:bg-[var(--quantum-cyan)]/90">
                            Get Started
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu */}
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                    <SheetTrigger asChild className="lg:hidden">
                        <Button variant="ghost" size="icon" className="h-10 w-10">
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                                />
                            </svg>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[300px] bg-[var(--background)] border-white/10">
                        <nav className="flex flex-col gap-4 mt-8">
                            <div>
                                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Platform</h4>
                                {navigation.platform.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-2 text-foreground hover:text-[var(--quantum-cyan)]"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                            <Separator className="bg-white/10" />
                            <div>
                                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Solutions</h4>
                                {navigation.solutions.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-2 text-foreground hover:text-[var(--quantum-cyan)]"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                            <Separator className="bg-white/10" />
                            <div>
                                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Resources</h4>
                                {navigation.resources.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-2 text-foreground hover:text-[var(--quantum-cyan)]"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                            <Separator className="bg-white/10" />
                            <Link href="/founders-1000" onClick={() => setMobileOpen(false)}>
                                <span className="gradient-text-gold font-semibold">Founder&apos;s 1000</span>
                            </Link>
                            <Link href="/contact" onClick={() => setMobileOpen(false)}>
                                <Button className="w-full bg-[var(--quantum-cyan)] text-black">
                                    Get Started
                                </Button>
                            </Link>
                        </nav>
                    </SheetContent>
                </Sheet>
            </nav>
        </header>
    );
}
