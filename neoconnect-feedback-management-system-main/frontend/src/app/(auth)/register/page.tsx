'use client';

import { useState } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Building2, Eye, EyeOff, Shield, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        department: '',
    });
    const [role, setRole] = useState<'Staff' | 'Secretariat' | 'Case Manager' | 'Admin'>('Staff');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSelectChange = (value: string | null) => {
        setFormData({ ...formData, department: value || '' });
        if (value) setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.department) {
            setError('Please select a department');
            return;
        }

        setError('');
        setLoading(true);

        const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

        try {
            const response = await fetch(`${API}/api/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ ...formData, role }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to register');
            }

            const data = await response.json();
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
        } catch (err: any) {
            setError(err.message || 'Failed to register');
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
                className="w-full max-w-[500px] relative z-10"
            >
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center space-x-2 group">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
                            <Shield className="w-7 h-7 text-primary-foreground" />
                        </div>
                        <span className="text-3xl font-black tracking-tight text-foreground">NeoConnect</span>
                    </Link>
                </div>

                <Card className="border-border/50 shadow-2xl shadow-black/5 bg-card/80 backdrop-blur-xl rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="pt-10 pb-6 px-10">
                        <CardTitle className="text-3xl font-bold tracking-tight text-center">Create Account</CardTitle>
                        <CardDescription className="text-center text-muted-foreground text-lg font-medium">
                            Join the platform for transparent feedback
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="px-10">
                        <form onSubmit={handleSubmit} className="space-y-5">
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
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-sm font-bold text-foreground/80 ml-1">Full Name</Label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <Input
                                            id="name"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="pl-12 h-14 rounded-2xl border-border/50 bg-secondary/30 focus:bg-background transition-all text-lg font-medium"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="department" className="text-sm font-bold text-foreground/80 ml-1">Department</Label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors z-10">
                                            <Building2 className="w-5 h-5" />
                                        </div>
                                        <Select onValueChange={handleSelectChange}>
                                            <SelectTrigger className="pl-12 h-14 rounded-2xl border-border/50 bg-secondary/30 focus:bg-background transition-all text-lg font-medium">
                                                <SelectValue placeholder="Select" />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-2xl border-border/50 shadow-2xl p-2">
                                                <SelectItem value="Engineering" className="rounded-xl py-3 font-medium cursor-pointer">Engineering</SelectItem>
                                                <SelectItem value="HR" className="rounded-xl py-3 font-medium cursor-pointer">HR</SelectItem>
                                                <SelectItem value="Facilities" className="rounded-xl py-3 font-medium cursor-pointer">Facilities</SelectItem>
                                                <SelectItem value="Operations" className="rounded-xl py-3 font-medium cursor-pointer">Operations</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-bold text-foreground/80 ml-1">Email Address</Label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="john@company.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="pl-12 h-14 rounded-2xl border-border/50 bg-secondary/30 focus:bg-background transition-all text-lg font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-sm font-bold text-foreground/80 ml-1">Password</Label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                                        <Lock className="w-5 h-5" />
                                    </div>
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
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
                                className="w-full h-14 text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98] mt-4"
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Creating Account...
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        Create Account
                                        <ArrowRight className="w-5 h-5" />
                                    </div>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4 pb-10 px-10 pt-4">
                        <div className="text-center text-muted-foreground font-medium">
                            Already have an account?{' '}
                            <Link href="/login" className="text-primary hover:underline font-bold">
                                Sign in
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
