'use client';

import { useState } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import api from '@/lib/api';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, Shield, ArrowRight } from 'lucide-react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { data } = await api.post('/auth/login', { email, password });
            login(
                {
                    _id: data._id,
                    name: data.name,
                    email: data.email,
                    role: data.role,
                    department: data.department
                },
                data.token
            );
        } catch (err: unknown) {
            setError((err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[440px] relative z-10"
            >
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center space-x-2 group">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
                            <Shield className="w-7 h-7 text-primary-foreground" />
                        </div>
                        <span className="text-3xl font-black tracking-tight text-foreground">NeoConnect</span>
                    </Link>
                </div>

                <Card className="border-border/50 shadow-2xl shadow-black/5 bg-card/80 backdrop-blur-xl rounded-[2rem] overflow-hidden">
                    <CardHeader className="pt-10 pb-6 px-10">
                        <CardTitle className="text-3xl font-bold tracking-tight text-center">Welcome Back</CardTitle>
                        <CardDescription className="text-center text-muted-foreground text-lg font-medium">
                            Enter your credentials to access your dashboard
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-10">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="bg-destructive/10 border border-destructive/20 text-destructive text-sm font-semibold p-4 rounded-xl flex items-center gap-3"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
                                    {error}
                                </motion.div>
                            )}
                            
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-bold text-foreground/80 ml-1">
                                    Email Address
                                </Label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="admin@neoconnect.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="pl-12 h-14 rounded-2xl border-border/50 bg-secondary/30 focus:bg-background transition-all text-lg font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-sm font-bold text-foreground/80 ml-1">
                                    Password
                                </Label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                                        <Lock className="w-5 h-5" />
                                    </div>
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="pl-12 pr-12 h-14 rounded-2xl border-border/50 bg-secondary/30 focus:bg-background transition-all text-lg font-medium"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            <Button 
                                type="submit" 
                                className="w-full h-14 text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Signing in...
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        Sign In
                                        <ArrowRight className="w-5 h-5" />
                                    </div>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4 pb-10 px-10 pt-6">
                        <div className="text-center text-muted-foreground font-medium">
                            Don't have an account?{' '}
                            <Link href="/register" className="text-primary hover:underline font-bold">
                                Create account
                            </Link>
                        </div>
                    </CardFooter>
                </Card>
                
                <p className="mt-8 text-center text-muted-foreground text-sm font-medium">
                    © 2026 NeoConnect. All rights reserved.
                </p>
            </motion.div>
        </div>
    );
}
