'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import api from '@/lib/api';
import { motion } from 'framer-motion';
import { AlertTriangle, BarChart3, Layers, ListTodo, TrendingUp } from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#64748b'];

interface AnalyticsData {
    totalCases: number;
    byDepartment: { name: string; value: number }[];
    byCategory: { name: string; value: number }[];
    byStatus: { name: string; value: number }[];
    hotspots: { department: string; category: string; count: number }[];
}

export default function AnalyticsDashboard() {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await api.get('/analytics');
                setData(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="text-muted-foreground font-bold text-lg">Analyzing feedback data...</p>
            </div>
        );
    }

    if (!data) return null;

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-foreground flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-xl">
                            <BarChart3 className="w-10 h-10 text-primary" />
                        </div>
                        Analytics Dashboard
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg font-medium">Real-time breakdown of company feedback and hotspots.</p>
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl shadow-black/5 rounded-3xl overflow-hidden group hover:border-primary/30 transition-all">
                    <CardHeader className="pb-2 px-8 pt-8 flex flex-row items-center justify-between">
                        <CardTitle className="text-muted-foreground text-xs font-bold uppercase tracking-widest">Total Cases</CardTitle>
                        <ListTodo className="w-5 h-5 text-primary" />
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                        <div className="text-5xl font-black text-foreground group-hover:scale-110 transition-transform origin-left">{data.totalCases}</div>
                    </CardContent>
                </Card>

                {data.hotspots.length > 0 && (
                    <Card className="border-destructive/30 bg-destructive/5 backdrop-blur shadow-xl shadow-destructive/5 rounded-3xl overflow-hidden md:col-span-3">
                        <CardHeader className="pb-4 px-8 pt-8">
                            <CardTitle className="text-destructive text-sm font-black flex items-center uppercase tracking-widest">
                                <span className="relative flex h-3 w-3 mr-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive"></span>
                                </span>
                                Active Hotspots Detected
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-8 pb-8">
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {data.hotspots.map((h, i) => (
                                    <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-destructive/5 border border-destructive/10 group hover:bg-destructive/10 transition-colors">
                                        <div className="flex flex-col">
                                            <span className="text-foreground font-bold text-sm">{h.department}</span>
                                            <span className="text-muted-foreground text-xs font-medium">{h.category}</span>
                                        </div>
                                        <span className="font-black text-destructive bg-destructive/10 px-3 py-1 rounded-full text-sm">{h.count} cases</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl shadow-black/5 rounded-[2rem] lg:col-span-1 overflow-hidden hover:border-primary/20 transition-all">
                    <CardHeader className="p-8 border-b border-border/50 bg-secondary/30">
                        <CardTitle className="flex items-center gap-3 text-xl font-bold">
                            <TrendingUp className="w-6 h-6 text-primary" /> 
                            By Status
                        </CardTitle>
                        <CardDescription className="font-medium">Distribution of case progress</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[350px] p-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={data.byStatus} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={8} dataKey="value" nameKey="name" stroke="none">
                                    {data.byStatus.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="outline-none" />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '1rem', border: '1px solid hsl(var(--border))', fontWeight: 'bold' }}
                                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                                />
                                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontWeight: 'bold', paddingTop: '20px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl shadow-black/5 rounded-[2rem] lg:col-span-2 overflow-hidden hover:border-primary/20 transition-all">
                    <CardHeader className="p-8 border-b border-border/50 bg-secondary/30">
                        <CardTitle className="flex items-center gap-3 text-xl font-bold">
                            <Layers className="w-6 h-6 text-indigo-500" /> 
                            By Department
                        </CardTitle>
                        <CardDescription className="font-medium">Feedback volume per functional area</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[350px] p-6 pt-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.byDepartment}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontWeight: 'bold', fill: 'hsl(var(--muted-foreground))' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontWeight: 'bold', fill: 'hsl(var(--muted-foreground))' }} />
                                <Tooltip 
                                    cursor={{ fill: 'hsl(var(--secondary)/0.5)', radius: 10 }}
                                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '1rem', border: '1px solid hsl(var(--border))', fontWeight: 'bold' }}
                                />
                                <Bar dataKey="value" fill="#6366f1" radius={[10, 10, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </motion.div>
    );
}
