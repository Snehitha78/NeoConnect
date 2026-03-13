'use client';

import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';
import { motion } from 'framer-motion';
import { MessageSquare, Filter, UserCheck, LayoutDashboard, FileText, CheckCircle2, AlertTriangle, TrendingUp, Users, PlusCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Case {
    _id: string;
    trackingId: string;
    category: string;
    department: string;
    severity: string;
    description: string;
    status: string;
    createdAt: string;
    actionTaken?: string;
    result?: string;
}

interface Manager {
    _id: string;
    name: string;
}

export default function DashboardDispatcher() {
    const { user } = useAuth();

    if (!user) return null;

    if (user.role === 'Secretariat') return <SecretariatDashboard />;
    if (user.role === 'Case Manager') return <ManagerOverview />;
    if (user.role === 'Admin') return <AdminOverview />;
    return <StaffOverview />;
}

function StaffOverview() {
    const [stats, setStats] = useState({ total: 0, resolved: 0, pending: 0 });
    const [cases, setCases] = useState<Case[]>([]);
    const [loading, setLoading] = useState(true);
    const [viewFilter, setViewFilter] = useState<'All' | 'Active' | 'Resolved'>('All');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/cases');
                setCases(data);
                setStats({
                    total: data.length,
                    resolved: data.filter((c: Case) => c.status === 'Resolved').length,
                    pending: data.filter((c: Case) => c.status !== 'Resolved').length
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const filteredCases = cases.filter(c => {
        if (viewFilter === 'Active') return c.status !== 'Resolved';
        if (viewFilter === 'Resolved') return c.status === 'Resolved';
        return true;
    });

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'New': return <Badge variant="outline" className="border-primary/50 bg-primary/10 text-primary rounded-full px-3 py-1 font-bold">New</Badge>;
            case 'Assigned': return <Badge variant="outline" className="border-indigo-500/50 bg-indigo-500/10 text-indigo-500 rounded-full px-3 py-1 font-bold">Assigned</Badge>;
            case 'In Progress': return <Badge variant="outline" className="border-amber-500/50 bg-amber-500/10 text-amber-600 rounded-full px-3 py-1 font-bold">In Progress</Badge>;
            case 'Resolved': return <Badge variant="outline" className="border-emerald-500/50 bg-emerald-500/10 text-emerald-600 rounded-full px-3 py-1 font-bold">Resolved</Badge>;
            case 'Escalated': return <Badge variant="destructive" className="rounded-full px-3 py-1 font-bold">Escalated</Badge>;
            default: return <Badge variant="secondary" className="rounded-full px-3 py-1 font-bold">{status}</Badge>;
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-foreground">
                        Welcome back, <span className="text-primary">{useAuth().user?.name}</span>
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg font-medium">Here is an overview of your feedback and activity.</p>
                </div>
                <Link href="/submit-case">
                    <Button className="bg-primary hover:bg-primary/90 h-14 px-8 text-lg font-bold shadow-lg shadow-primary/20 rounded-2xl transition-all hover:scale-105 active:scale-95">
                        <PlusCircle className="mr-2 w-6 h-6" />
                        Submit New Case
                    </Button>
                </Link>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                <Card 
                    onClick={() => setViewFilter('All')}
                    className={`border-border/50 bg-card/50 backdrop-blur shadow-xl shadow-black/5 rounded-3xl overflow-hidden group hover:border-primary/30 transition-all cursor-pointer ${viewFilter === 'All' ? 'ring-2 ring-primary border-primary/50' : ''}`}
                >
                    <CardHeader className="pb-2 px-8 pt-8">
                        <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Total Submissions
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                        <div className="text-5xl font-black text-foreground group-hover:scale-110 transition-transform origin-left">{loading ? '...' : stats.total}</div>
                    </CardContent>
                </Card>
                <Card 
                    onClick={() => setViewFilter('Active')}
                    className={`border-border/50 bg-card/50 backdrop-blur shadow-xl shadow-black/5 rounded-3xl overflow-hidden group hover:border-amber-500/30 transition-all cursor-pointer ${viewFilter === 'Active' ? 'ring-2 ring-amber-500 border-amber-500/50' : ''}`}
                >
                    <CardHeader className="pb-2 px-8 pt-8">
                        <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                            Active Cases
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                        <div className="text-5xl font-black text-amber-500 group-hover:scale-110 transition-transform origin-left">{loading ? '...' : stats.pending}</div>
                    </CardContent>
                </Card>
                <Card 
                    onClick={() => setViewFilter('Resolved')}
                    className={`border-border/50 bg-card/50 backdrop-blur shadow-xl shadow-black/5 rounded-3xl overflow-hidden group hover:border-emerald-500/30 transition-all cursor-pointer ${viewFilter === 'Resolved' ? 'ring-2 ring-emerald-500 border-emerald-500/50' : ''}`}
                >
                    <CardHeader className="pb-2 px-8 pt-8">
                        <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            Resolved
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                        <div className="text-5xl font-black text-emerald-500 group-hover:scale-110 transition-transform origin-left">{loading ? '...' : stats.resolved}</div>
                    </CardContent>
                </Card>
            </div>

            <Card className="border-border/50 bg-card/50 backdrop-blur shadow-2xl shadow-black/5 rounded-[2rem] overflow-hidden">
                <CardHeader className="p-8 border-b border-border/50 bg-secondary/30">
                    <CardTitle className="text-2xl font-bold flex items-center gap-3">
                        <FileText className="w-6 h-6 text-primary" />
                        {viewFilter === 'All' ? 'My Recent Submissions' : viewFilter === 'Active' ? 'Active Cases' : 'Resolved Cases'}
                    </CardTitle>
                    <CardDescription className="text-base font-medium">
                        {viewFilter === 'All' ? 'Track the progress of your submitted feedback.' : viewFilter === 'Active' ? 'View cases that are currently being processed.' : 'View cases that have been successfully resolved.'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center p-12 text-muted-foreground gap-4">
                            <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                            <p className="font-bold">Loading cases...</p>
                        </div>
                    ) : filteredCases.length === 0 ? (
                        <div className="text-center p-12 text-muted-foreground">
                            <p className="font-medium">No {viewFilter !== 'All' ? viewFilter.toLowerCase() : ''} submissions yet.</p>
                            {viewFilter === 'All' && <Link href="/submit-case" className="text-primary hover:underline font-bold mt-2 inline-block">Submit your first case</Link>}
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-secondary/20">
                                    <TableRow className="border-border/50 hover:bg-transparent">
                                        <TableHead className="font-bold text-foreground py-6 pl-8">Case ID</TableHead>
                                        <TableHead className="font-bold text-foreground">Category</TableHead>
                                        <TableHead className="font-bold text-foreground">Status</TableHead>
                                        <TableHead className="font-bold text-foreground text-right pr-8">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredCases.map((c) => (
                                        <TableRow key={c._id} className="border-border/50 hover:bg-secondary/10 transition-colors">
                                            <TableCell className="font-bold text-primary py-6 pl-8">{c.trackingId}</TableCell>
                                            <TableCell className="font-medium">{c.category}</TableCell>
                                            <TableCell>{getStatusBadge(c.status)}</TableCell>
                                            <TableCell className="text-right pr-8">
                                                <Dialog>
                                                    <DialogTrigger
                                                        render={
                                                            <Button variant="ghost" size="sm" className="h-10 px-4 rounded-xl font-bold text-primary hover:bg-primary/10">
                                                                View Details
                                                            </Button>
                                                        }
                                                    />
                                                    <DialogContent className="rounded-[2.5rem] border-border/50 shadow-2xl p-10 bg-card/95 backdrop-blur-xl max-w-2xl">
                                                        <DialogHeader>
                                                            <DialogTitle className="flex items-center gap-3 text-3xl font-black tracking-tight">
                                                                <div className="p-3 bg-primary/10 rounded-2xl">
                                                                    <FileText className="w-8 h-8 text-primary" />
                                                                </div>
                                                                Case {c.trackingId}
                                                            </DialogTitle>
                                                        </DialogHeader>
                                                        
                                                        <div className="grid grid-cols-2 gap-6 py-8">
                                                            <div className="space-y-1">
                                                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Status</p>
                                                                <div>{getStatusBadge(c.status)}</div>
                                                            </div>
                                                            <div className="space-y-1">
                                                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Submitted On</p>
                                                                <p className="text-lg font-bold">{new Date(c.createdAt).toLocaleDateString()}</p>
                                                            </div>
                                                            <div className="space-y-1">
                                                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Category</p>
                                                                <p className="text-lg font-bold">{c.category}</p>
                                                            </div>
                                                            <div className="space-y-1">
                                                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Severity</p>
                                                                <Badge className={`rounded-full px-3 py-1 font-bold ${
                                                                    c.severity === 'High' ? 'bg-destructive/10 text-destructive' :
                                                                    c.severity === 'Medium' ? 'bg-amber-500/10 text-amber-600' :
                                                                    'bg-emerald-500/10 text-emerald-600'
                                                                }`}>
                                                                    {c.severity}
                                                                </Badge>
                                                            </div>
                                                        </div>

                                                        <div className="space-y-6">
                                                            <div className="p-6 rounded-3xl bg-secondary/30 border border-border/50">
                                                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Description</p>
                                                                <p className="text-foreground font-medium leading-relaxed">{c.description}</p>
                                                            </div>

                                                            {c.status === 'Resolved' && (
                                                                <motion.div 
                                                                    initial={{ opacity: 0, y: 10 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/20"
                                                                >
                                                                    <div className="flex items-center gap-2 mb-4 text-emerald-600">
                                                                        <CheckCircle2 className="w-5 h-5" />
                                                                        <span className="font-black uppercase tracking-widest text-xs">Resolution Details</span>
                                                                    </div>
                                                                    <div className="space-y-4">
                                                                        <div>
                                                                            <p className="text-[10px] font-bold text-emerald-600/60 uppercase tracking-widest mb-1">Action Taken</p>
                                                                            <p className="font-bold text-foreground">{c.actionTaken || "Internal policy review and adjustments."}</p>
                                                                        </div>
                                                                        <div>
                                                                            <p className="text-[10px] font-bold text-emerald-600/60 uppercase tracking-widest mb-1">Final Outcome</p>
                                                                            <p className="font-bold text-foreground">{c.result || "Issue successfully addressed and closed."}</p>
                                                                        </div>
                                                                    </div>
                                                                </motion.div>
                                                            )}
                                                        </div>

                                                        <DialogFooter className="mt-8">
                                                            <Button
                                                                className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-lg font-bold"
                                                                render={<span className="cursor-pointer flex items-center justify-center">Close</span>}
                                                            />
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </Dialog>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl shadow-black/5 rounded-3xl overflow-hidden group hover:border-purple-500/30 transition-all">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-purple-500" />
                            Public Hub
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground font-medium">Check the <Link href="/public-hub" className="text-purple-500 hover:underline font-bold">Public Hub</Link> for company-wide updates and impact tracking.</p>
                    </CardContent>
                </Card>
                <Card className="border-border/50 bg-card/50 backdrop-blur shadow-xl shadow-black/5 rounded-3xl overflow-hidden group hover:border-primary/30 transition-all">
                    <CardHeader className="pb-4">
                        <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-primary" />
                            Company Polls
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground font-medium">Voice your opinion in active <Link href="/polls" className="text-primary hover:underline font-bold">Polls</Link> and see what others think.</p>
                    </CardContent>
                </Card>
            </div>
        </motion.div>
    );
}

function ManagerOverview() {
    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 text-center py-20">
            <LayoutDashboard className="w-20 h-20 mx-auto text-zinc-700 mb-6" />
            <h1 className="text-3xl font-bold text-zinc-100">Manager Overview</h1>
            <p className="text-zinc-400 max-w-md mx-auto">You have access to the Case Management system and Analytics.</p>
            <div className="flex justify-center gap-4 mt-8">
                <Link href="/manager">
                    <Button className="bg-blue-600 hover:bg-blue-700">Manage Cases</Button>
                </Link>
                <Link href="/analytics">
                    <Button variant="outline" className="border-zinc-700">View Analytics</Button>
                </Link>
            </div>
        </motion.div>
    );
}

function AdminOverview() {
    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-100">System Administrator</h1>
                    <p className="text-zinc-400 mt-1">Full system control and user management.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
                <Card className="border-zinc-800 bg-zinc-900/50 backdrop-blur">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-400">Users</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Link href="/admin">
                            <Button variant="link" className="text-2xl font-bold text-blue-400 p-0">Manage Users</Button>
                        </Link>
                    </CardContent>
                </Card>
                <Card className="border-zinc-800 bg-zinc-900/50 backdrop-blur">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-400">Analytics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Link href="/analytics">
                            <Button variant="link" className="text-2xl font-bold text-purple-400 p-0">View Reports</Button>
                        </Link>
                    </CardContent>
                </Card>
                <Card className="border-zinc-800 bg-zinc-900/50 backdrop-blur">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-400">Polls</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Link href="/polls">
                            <Button variant="link" className="text-2xl font-bold text-emerald-400 p-0">Manage Polls</Button>
                        </Link>
                    </CardContent>
                </Card>
                <Card className="border-zinc-800 bg-zinc-900/50 backdrop-blur">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-400">Inbox</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Link href="/dashboard">
                            <span className="text-2xl font-bold text-zinc-100">Secretariat Mode</span>
                        </Link>
                    </CardContent>
                </Card>
            </div>
            
            <div className="mt-8">
                <SecretariatDashboard />
            </div>
        </motion.div>
    );
}

function SecretariatDashboard() {
    const { user } = useAuth();
    const [cases, setCases] = useState<Case[]>([]);
    const [managers, setManagers] = useState<Manager[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterDep, setFilterDep] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterSeverity, setFilterSeverity] = useState('All');

    const [selectedCase, setSelectedCase] = useState<string | null>(null);
    const [managerId, setManagerId] = useState('');
    const [isAssigning, setIsAssigning] = useState(false);

    const fetchCases = useCallback(async () => {
        setLoading(true);
        try {
            let query = '/cases?';
            if (filterDep !== 'All') query += `department=${filterDep}&`;
            if (filterStatus !== 'All') query += `status=${filterStatus}&`;
            if (filterSeverity !== 'All') query += `severity=${filterSeverity}&`;

            const { data } = await api.get(query);
            setCases(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [filterDep, filterStatus, filterSeverity]);

    const fetchManagers = async () => {
        try {
            const { data } = await api.get('/users?role=Case Manager');
            setManagers(data);
        } catch (err) {
            console.error('Could not fetch managers', err);
        }
    };

    useEffect(() => {
        fetchCases();
        if (user?.role === 'Secretariat' || user?.role === 'Admin') {
            fetchManagers();
        }
    }, [fetchCases, user?.role]);

    const handleAssign = async () => {
        if (!selectedCase || !managerId) return;
        setIsAssigning(true);
        try {
            await api.post('/cases/assign', { caseId: selectedCase, managerId });
            setSelectedCase(null);
            setManagerId('');
            fetchCases();
        } catch (err) {
            console.error('Failed to assign', err);
        } finally {
            setIsAssigning(false);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'New': return <Badge variant="outline" className="border-primary/50 bg-primary/10 text-primary rounded-full px-3 py-1 font-bold">New</Badge>;
            case 'Assigned': return <Badge variant="outline" className="border-indigo-500/50 bg-indigo-500/10 text-indigo-500 rounded-full px-3 py-1 font-bold">Assigned</Badge>;
            case 'In Progress': return <Badge variant="outline" className="border-amber-500/50 bg-amber-500/10 text-amber-600 rounded-full px-3 py-1 font-bold">In Progress</Badge>;
            case 'Resolved': return <Badge variant="outline" className="border-emerald-500/50 bg-emerald-500/10 text-emerald-600 rounded-full px-3 py-1 font-bold">Resolved</Badge>;
            case 'Escalated': return <Badge variant="destructive" className="rounded-full px-3 py-1 font-bold">Escalated</Badge>;
            default: return <Badge variant="secondary" className="rounded-full px-3 py-1 font-bold">{status}</Badge>;
        }
    };

    return (
        <div className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-foreground flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-xl">
                            <LayoutDashboard className="w-10 h-10 text-primary" />
                        </div>
                        Secretariat Inbox
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg font-medium">Manage and assign incoming organizational feedback.</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 bg-card/50 p-2 rounded-2xl border border-border/50 backdrop-blur-sm">
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                        <SelectTrigger className="w-[160px] h-11 rounded-xl border-border/50 bg-background font-bold hover:bg-secondary transition-colors">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-border/50 shadow-xl">
                            <SelectItem value="All">All Statuses</SelectItem>
                            <SelectItem value="New">New</SelectItem>
                            <SelectItem value="Assigned">Assigned</SelectItem>
                            <SelectItem value="Resolved">Resolved</SelectItem>
                            <SelectItem value="Escalated">Escalated</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select value={filterDep} onValueChange={setFilterDep}>
                        <SelectTrigger className="w-[160px] h-11 rounded-xl border-border/50 bg-background font-bold hover:bg-secondary transition-colors">
                            <SelectValue placeholder="Department" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-border/50 shadow-xl">
                            <SelectItem value="All">All Departments</SelectItem>
                            <SelectItem value="Engineering">Engineering</SelectItem>
                            <SelectItem value="HR">HR</SelectItem>
                            <SelectItem value="Facilities">Facilities</SelectItem>
                            <SelectItem value="Operations">Operations</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                        <SelectTrigger className="w-[160px] h-11 rounded-xl border-border/50 bg-background font-bold hover:bg-secondary transition-colors">
                            <SelectValue placeholder="Severity" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-border/50 shadow-xl">
                            <SelectItem value="All">All Severities</SelectItem>
                            <SelectItem value="Low">Low</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="High">High</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Card className="border-border/50 bg-card/50 backdrop-blur shadow-2xl shadow-black/5 rounded-[2rem] overflow-hidden">
                <CardHeader className="p-8 border-b border-border/50 bg-secondary/30">
                    <CardTitle className="text-2xl font-bold flex items-center gap-3">
                        <Filter className="w-6 h-6 text-primary" />
                        Active Cases ({cases.length})
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center p-24 text-muted-foreground gap-4">
                            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                            <p className="font-bold text-lg">Loading cases...</p>
                        </div>
                    ) : cases.length === 0 ? (
                        <div className="text-center p-24 text-muted-foreground">
                            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                                <MessageSquare className="w-10 h-10 text-muted-foreground/50" />
                            </div>
                            <h3 className="font-black text-2xl text-foreground mb-2">Inbox Clear</h3>
                            <p className="text-lg font-medium">No cases match the current filters.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-secondary/20">
                                    <TableRow className="border-border/50 hover:bg-transparent">
                                        <TableHead className="text-foreground font-bold py-6 pl-8">Case Details</TableHead>
                                        <TableHead className="text-foreground font-bold py-6">Severity</TableHead>
                                        <TableHead className="text-foreground font-bold py-6">Status</TableHead>
                                        <TableHead className="text-foreground font-bold py-6 text-right pr-8">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {cases.map((c) => (
                                        <TableRow key={c._id} className="border-border/50 hover:bg-secondary/10 transition-colors group">
                                            <TableCell className="py-6 pl-8">
                                                <div className="font-black font-mono text-primary text-base group-hover:translate-x-1 transition-transform">{c.trackingId}</div>
                                                <div className="text-sm text-muted-foreground font-semibold mt-1 flex items-center gap-2">
                                                    <Badge variant="outline" className="text-[10px] uppercase tracking-tighter px-2 py-0 h-4 border-border/50">{c.department}</Badge>
                                                    <span className="opacity-40">•</span>
                                                    {new Date(c.createdAt).toLocaleDateString()}
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-6">
                                                <div className="font-bold text-foreground mb-1">{c.category}</div>
                                                <p className="text-sm text-muted-foreground font-medium truncate max-w-[200px]">{c.description}</p>
                                            </TableCell>
                                            <TableCell className="py-6">
                                                {c.severity === 'High' && <Badge className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full font-bold shadow-sm shadow-destructive/20">High</Badge>}
                                                {c.severity === 'Medium' && <Badge className="bg-amber-500 text-white px-3 py-1 rounded-full font-bold shadow-sm shadow-amber-500/20">Medium</Badge>}
                                                {c.severity === 'Low' && <Badge className="bg-emerald-500 text-white px-3 py-1 rounded-full font-bold shadow-sm shadow-emerald-500/20">Low</Badge>}
                                            </TableCell>
                                            <TableCell className="py-6">{getStatusBadge(c.status)}</TableCell>
                                            <TableCell className="py-6 text-right pr-8">
                                                <Dialog onOpenChange={(open) => {
                                                    if (open) setSelectedCase(c._id);
                                                }}>
                                                    <DialogTrigger
                                                        render={
                                                            <Button
                                                                variant={c.status === 'New' || c.status === 'Escalated' ? 'default' : 'outline'}
                                                                size="sm"
                                                                className={`h-10 px-6 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 ${
                                                                    c.status === 'New' || c.status === 'Escalated' 
                                                                    ? 'bg-primary shadow-lg shadow-primary/20' 
                                                                    : 'border-border/50 text-muted-foreground opacity-50'
                                                                }`}
                                                                disabled={c.status !== 'New' && c.status !== 'Escalated'}
                                                            >
                                                                Assign
                                                            </Button>
                                                        }
                                                    />
                                                    <DialogContent className="rounded-[2.5rem] border-border/50 shadow-2xl p-10 bg-card/95 backdrop-blur-xl">
                                                        <DialogHeader>
                                                            <DialogTitle className="flex items-center gap-3 text-3xl font-black tracking-tight">
                                                                <div className="p-3 bg-primary/10 rounded-2xl">
                                                                    <UserCheck className="w-8 h-8 text-primary" />
                                                                </div>
                                                                Assign Case Manager
                                                            </DialogTitle>
                                                        </DialogHeader>
                                                        <div className="space-y-6 py-10">
                                                            <div className="space-y-3">
                                                                <Label className="text-base font-bold text-foreground/80 ml-1">Select Personnel</Label>
                                                                <Select value={managerId} onValueChange={setManagerId}>
                                                                    <SelectTrigger className="h-14 rounded-2xl border-border/50 bg-secondary/30 text-lg font-medium focus:bg-background transition-all">
                                                                        <SelectValue placeholder="Choose a manager..." />
                                                                    </SelectTrigger>
                                                                    <SelectContent className="rounded-2xl border-border/50 shadow-2xl p-2">
                                                                        {managers.map(m => (
                                                                            <SelectItem key={m._id} value={m._id} className="rounded-xl py-3 font-medium cursor-pointer">
                                                                                {m.name}
                                                                            </SelectItem>
                                                                        ))}
                                                                    </SelectContent>
                                                                </Select>
                                                            </div>
                                                        </div>
                                                        <DialogFooter>
                                                            <Button 
                                                                onClick={handleAssign} 
                                                                className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-xl font-bold shadow-2xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]" 
                                                                disabled={isAssigning || !managerId}
                                                            >
                                                                {isAssigning ? (
                                                                    <div className="flex items-center gap-3">
                                                                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                                        Assigning...
                                                                    </div>
                                                                ) : (
                                                                    <div className="flex items-center gap-3">
                                                                        Confirm Assignment
                                                                        <ArrowRight className="w-6 h-6" />
                                                                    </div>
                                                                )}
                                                            </Button>
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </Dialog>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
