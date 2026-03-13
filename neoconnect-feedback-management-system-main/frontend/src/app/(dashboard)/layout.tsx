import Sidebar from '@/components/layout/Sidebar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto md:ml-72 p-6 md:p-12 pt-24 md:pt-12 bg-secondary/10 relative">
                {/* Subtle background glow for main area */}
                <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-primary/5 blur-[100px] -z-10 rounded-full" />
                <div className="max-w-7xl mx-auto relative z-10">
                    {children}
                </div>
            </main>
        </div>
    );
}
