import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Truck, ShieldCheck, ClipboardList } from 'lucide-react';

const Layout = ({ children }) => {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Gate Entry', icon: ClipboardList },
        { path: '/masters', label: 'Masters', icon: Truck },
        { path: '/security', label: 'Security', icon: ShieldCheck },
    ];

    return (
        <div className="min-h-screen bg-background flex font-sans relative overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `url('/bg.png')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />

            {/* Sidebar */}
            <aside className="w-72 bg-dhl-red text-white shadow-2xl flex flex-col z-10 relative">
                <div className="p-8 border-b border-white/10 flex items-center gap-4">
                    <img src="/logo.png" alt="DHL Logo" className="h-10 w-auto rounded shadow-sm" />
                    <h1 className="text-3xl font-black italic tracking-tighter leading-none">
                        DHL <br />
                        <span className="text-dhl-yellow not-italic font-bold text-lg">Logistics</span>
                    </h1>
                </div>

                <nav className="flex-1 p-6 space-y-3">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-4 px-6 py-4 rounded-xl font-bold transition-all duration-300 group ${isActive
                                        ? 'bg-dhl-yellow text-dhl-black shadow-lg transform translate-x-2'
                                        : 'text-white/90 hover:bg-white/10 hover:text-white hover:translate-x-1'
                                    }`}
                            >
                                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                <span className="text-lg">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-8 text-xs text-white/60 border-t border-white/10">
                    <p>&copy; 2025 Logistics Pro</p>
                    <p className="mt-1 opacity-50">v1.0.0 • System Active</p>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative z-10">
                {/* Header Bar */}
                <header className="bg-surface/90 backdrop-blur-md h-20 shadow-sm flex items-center justify-between px-10 border-b border-gray-200 sticky top-0 z-20">
                    <h2 className="text-2xl font-black text-gray-800 tracking-tight">
                        {navItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}
                    </h2>
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden md:block">
                            <p className="font-bold text-gray-900 text-sm">Admin User</p>
                            <p className="text-gray-500 text-xs font-medium">Plant Manager • Bangalore Hub</p>
                        </div>
                        <div className="w-12 h-12 bg-dhl-yellow rounded-full flex items-center justify-center font-black text-dhl-red text-lg shadow-md border-2 border-white ring-2 ring-gray-100">
                            AU
                        </div>
                    </div>
                </header>

                <div className="p-10 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
