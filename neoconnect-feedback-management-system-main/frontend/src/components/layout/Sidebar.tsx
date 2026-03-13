'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';
import {
    Home,
    FileText,
    PlusCircle,
    BarChart2,
    Settings,
    Users,
    MessageSquare,
    LogOut,
    Menu,
    Briefcase,
    Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Sidebar() {
    const { user, logout } = useAuth();
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    if (!user) return null;

    const staffLinks = [
        { name: 'Dashboard', href: '/dashboard', icon: Home },
        { name: 'Submit Case', href: '/submit-case', icon: PlusCircle },
        { name: 'My Cases', href: '/my-cases', icon: FileText },
        { name: 'Polls', href: '/polls', icon: MessageSquare },
        { name: 'Public Hub', href: '/public-hub', icon: Users },
    ];

    const managerLinks = [
        { name: 'Dashboard', href: '/dashboard', icon: Home },
        { name: 'Manager View', href: '/manager', icon: Briefcase },
        { name: 'Analytics', href: '/analytics', icon: BarChart2 },
        { name: 'Public Hub', href: '/public-hub', icon: Users },
    ];

    const secretariatLinks = [
        { name: 'Dashboard', href: '/dashboard', icon: Home },
        { name: 'Polls', href: '/polls', icon: MessageSquare },
        { name: 'Analytics', href: '/analytics', icon: BarChart2 },
        { name: 'Public Hub', href: '/public-hub', icon: Users },
    ];

    const adminLinks = [
        { name: 'Dashboard', href: '/dashboard', icon: Home },
        { name: 'Admin Panel', href: '/admin', icon: Settings },
        { name: 'Analytics', href: '/analytics', icon: BarChart2 },
        { name: 'Public Hub', href: '/public-hub', icon: Users },
    ];

    let links = staffLinks;
    if (user.role === 'Case Manager') links = managerLinks;
    if (user.role === 'Secretariat') links = secretariatLinks;
    if (user.role === 'Admin') links = adminLinks;

    return (
        <>
            {/* Mobile Menu Toggle */}
            <div className="md:hidden p-4 fixed top-0 left-0 z-50">
                <Button variant="outline" size="icon" onClick={() => setIsOpen(!isOpen)} className="bg-background/80 backdrop-blur-md border-border/50 shadow-sm">
                    <Menu className="w-6 h-6" />
                </Button>
            </div>

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 bg-sidebar border-r border-sidebar-border w-72 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out z-40 flex flex-col h-screen shadow-xl shadow-black/5`}>
                {/* Header/Logo */}
                <div className="flex items-center px-8 h-24 border-b border-sidebar-border/50">
                    <Link href="/dashboard" className="flex items-center gap-3 group">
                        <div className="p-2.5 bg-sidebar-primary rounded-xl shadow-lg shadow-sidebar-primary/20 transition-transform group-hover:scale-105">
                            <Shield className="w-6 h-6 text-sidebar-primary-foreground" />
                        </div>
                        <span className="text-sidebar-foreground font-black text-2xl tracking-tight">
                            NeoConnect
                        </span>
                    </Link>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto py-8 px-4">
                    <nav className="space-y-1.5">
                        {links.map((link) => {
                            const Icon = link.icon;
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center space-x-3 px-5 py-3.5 rounded-2xl transition-all duration-200 group relative ${
                                        isActive
                                            ? 'bg-sidebar-accent text-sidebar-accent-foreground font-bold shadow-sm border border-sidebar-border/30'
                                            : 'text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground font-medium'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div 
                                            layoutId="sidebar-active"
                                            className="absolute left-0 w-1 h-6 bg-sidebar-primary rounded-r-full"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                    <Icon className={`w-5 h-5 transition-colors ${
                                        isActive ? 'text-sidebar-primary' : 'group-hover:text-sidebar-primary'
                                    }`} />
                                    <span>{link.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* User Profile & Logout */}
                <div className="p-6 border-t border-sidebar-border/50 bg-sidebar-accent/20">
                    <div className="flex items-center gap-3 mb-6 px-2">
                        <div className="w-12 h-12 rounded-full bg-sidebar-primary/10 border border-sidebar-primary/20 flex items-center justify-center text-sidebar-primary font-black text-xl shadow-inner">
                            {user.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sidebar-foreground font-bold text-sm truncate">{user.name}</p>
                            <p className="text-sidebar-foreground/50 text-xs font-semibold truncate uppercase tracking-wider">{user.role}</p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        onClick={logout}
                        className="w-full flex items-center justify-start space-x-3 px-5 py-3 rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive font-bold transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Sign Out</span>
                    </Button>
                </div>
            </aside>
            
            {/* Mobile Overlay */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
