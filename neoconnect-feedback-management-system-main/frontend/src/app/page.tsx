'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MessageSquare, Shield, BarChart3, Users, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/20 overflow-x-hidden">
            {/* Navigation */}
            <nav className="flex items-center justify-between px-8 py-5 border-b border-border/40 backdrop-blur-xl sticky top-0 z-50 bg-background/80">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                        <MessageSquare className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-foreground">NeoConnect</span>
                </div>
                <div className="flex items-center space-x-6">
                    <Link href="/login">
                        <Button variant="ghost" className="text-muted-foreground hover:text-foreground font-medium">
                            Login
                        </Button>
                    </Link>
                    <Link href="/register">
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 font-semibold shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                            Get Started
                        </Button>
                    </Link>
                </div>
            </nav>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative px-6 pt-32 pb-40 overflow-hidden">
                    {/* Background Gradients */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 dark:opacity-20 pointer-events-none">
                        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/40 blur-[120px] rounded-full" />
                        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/30 blur-[100px] rounded-full" />
                    </div>

                    <div className="max-w-5xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-8 animate-fade-in">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                <span>Next-Gen Feedback Management</span>
                            </div>
                            
                            <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05] text-gradient">
                                Transparent Feedback. <br />
                                Structural Impact.
                            </h1>
                            
                            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
                                Bridge the gap between employees and management. Submit feedback, track resolutions in real-time, and drive meaningful organizational change with data-driven insights.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                <Link href="/register">
                                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 h-16 text-xl font-bold shadow-2xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 group">
                                        Join NeoConnect 
                                        <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Link href="/public-hub">
                                    <Button size="lg" variant="outline" className="border-border hover:bg-secondary/50 px-10 h-16 text-xl font-semibold backdrop-blur-sm transition-all">
                                        View Public Hub
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-32 px-6 max-w-7xl mx-auto relative">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-bold mb-4">Powerful Features for Modern Teams</h2>
                        <p className="text-muted-foreground text-lg">Everything you need to manage workplace feedback effectively.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            {
                                icon: <Shield className="w-8 h-8 text-indigo-500" />,
                                title: "Safe & Anonymous",
                                desc: "Full identity protection ensures staff can raise concerns without fear, fostering a culture of honesty.",
                                color: "bg-indigo-500/10 border-indigo-500/20"
                            },
                            {
                                icon: <BarChart3 className="w-8 h-8 text-emerald-500" />,
                                title: "Impact Analytics",
                                desc: "Identify systemic issues with hotspot detection and track response efficiency through visual dashboards.",
                                color: "bg-emerald-500/10 border-emerald-500/20"
                            },
                            {
                                icon: <Users className="w-8 h-8 text-blue-500" />,
                                title: "Role-Based Control",
                                desc: "Dedicated workflows for Staff, Managers, and Admin ensure every case is handled by the right person.",
                                color: "bg-blue-500/10 border-blue-500/20"
                            }
                        ].map((feature, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -10 }}
                                className="p-10 rounded-3xl bg-card border border-border/50 shadow-xl shadow-black/5 hover:border-primary/30 transition-all group"
                            >
                                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 border transition-transform group-hover:scale-110`}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed font-medium">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Social Proof/Stats Section */}
                <section className="py-24 bg-secondary/30 border-y border-border/50">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        <div>
                            <div className="text-5xl font-black text-primary mb-2">98%</div>
                            <div className="text-muted-foreground font-semibold uppercase tracking-wider text-sm">Resolution Rate</div>
                        </div>
                        <div>
                            <div className="text-5xl font-black text-primary mb-2">24h</div>
                            <div className="text-muted-foreground font-semibold uppercase tracking-wider text-sm">Avg. Response</div>
                        </div>
                        <div>
                            <div className="text-5xl font-black text-primary mb-2">1.2k</div>
                            <div className="text-muted-foreground font-semibold uppercase tracking-wider text-sm">Active Users</div>
                        </div>
                        <div>
                            <div className="text-5xl font-black text-primary mb-2">50+</div>
                            <div className="text-muted-foreground font-semibold uppercase tracking-wider text-sm">Enterprises</div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-32 px-6">
                    <div className="max-w-5xl mx-auto rounded-[3rem] bg-primary p-12 md:p-20 text-center relative overflow-hidden shadow-3xl shadow-primary/40">
                        {/* Decorative background elements */}
                        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
                        
                        <h2 className="text-4xl md:text-6xl font-black text-primary-foreground mb-8 leading-tight">
                            Ready to transform your workplace culture?
                        </h2>
                        <p className="text-primary-foreground/80 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-medium">
                            Join hundreds of forward-thinking organizations using NeoConnect to build a better future together.
                        </p>
                        <Link href="/register">
                            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 px-12 h-18 text-2xl font-black shadow-xl transition-all hover:scale-105 active:scale-95">
                                Start Free Trial <ArrowRight className="ml-3 w-7 h-7" />
                            </Button>
                        </Link>
                    </div>
                </section>
            </main>

            <footer className="py-12 px-8 border-t border-border/50 bg-background text-muted-foreground">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                            <MessageSquare className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-lg font-bold text-foreground">NeoConnect</span>
                    </div>
                    <div className="flex space-x-8 font-medium">
                        <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms</a>
                        <a href="#" className="hover:text-primary transition-colors">Contact</a>
                    </div>
                    <div className="text-sm font-medium">
                        © 2026 NeoConnect. Built for impact.
                    </div>
                </div>
            </footer>
        </div>
    );
}
