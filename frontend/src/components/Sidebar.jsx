import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Layers, FileText, BarChart3, Bot, LogOut, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const baseNavLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/workflows', label: 'Workflows', icon: Layers },
    { path: '/cases', label: 'Cases', icon: FileText },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/ai-assistant', label: 'AI Assistant', icon: Bot },
];

const Sidebar = () => {
    const navigate = useNavigate();

    let role = 'patient';
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.role) role = user.role.toLowerCase();
    } catch (e) { }

    const staffRoles = ['billing', 'lab', 'pharmacy', 'insurance', 'admin'];
    const isStaff = staffRoles.includes(role);

    const navLinks = baseNavLinks.filter(item => {
        if (role === 'patient') {
            return !['/analytics', '/ai-assistant'].includes(item.path);
        }
        if (isStaff) {
            if (role === 'admin') return !['/cases', '/ai-assistant', '/workflows'].includes(item.path);
            return !['/cases', '/ai-assistant'].includes(item.path);
        }
        return true;
    }).map(item => {
        if (role === 'patient' && item.path === '/cases') {
            return { ...item, label: 'My Cases' };
        }
        return item;
    });

    const handleLogout = () => {
        // Basic logout logic
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <aside className="w-64 border-r border-slate-800/60 bg-slate-900/50 backdrop-blur-xl flex flex-col z-20 shrink-0 h-full">
            <div className="h-20 flex items-center px-6 border-b border-slate-800/60 shrink-0">
                <div className="flex items-center gap-2">
                    <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center p-[1px]">
                        <div className="w-full h-full bg-navy-900 rounded-[7px] flex items-center justify-center">
                            <Activity className="w-4 h-4 text-teal-400" />
                        </div>
                    </div>
                    <span className="font-bold text-xl tracking-tight hidden sm:block text-slate-100">MedFlow</span>
                </div>
            </div>

            <div className="flex-1 py-6 flex flex-col gap-2 px-4 overflow-y-auto">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">Overview</div>
                {navLinks.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/20 shadow-[0_0_15px_rgba(20,184,166,0.1)]"
                                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                    </NavLink>
                ))}
            </div>

            <div className="p-4 border-t border-slate-800/60 shrink-0">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
