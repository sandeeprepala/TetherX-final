import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    Activity, CheckCircle, Users, AlertTriangle,
    TrendingUp, FileText, Layers, Clock
} from 'lucide-react';
import api from '../../services/api';

// ─── Animated Number ──────────────────────────────────────────────────────────
const AnimatedNumber = ({ value }) => {
    const [display, setDisplay] = useState(0);
    useEffect(() => {
        let start = 0;
        const end = Number(value) || 0;
        if (start === end) return;
        const step = Math.ceil(end / 30);
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setDisplay(end); clearInterval(timer); }
            else setDisplay(start);
        }, 30);
        return () => clearInterval(timer);
    }, [value]);
    return <span>{display}</span>;
};

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ icon, label, value, color, glow, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        className={`glass-card border border-slate-700/50 p-6 flex items-center gap-5 hover:border-slate-600/50 transition-all relative overflow-hidden group`}
        style={{ boxShadow: `0 0 30px ${glow}15` }}
    >
        {/* Glow blob */}
        <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" style={{ background: glow }} />
        <div className={`p-3.5 rounded-2xl shrink-0`} style={{ background: `${glow}20`, color: glow }}>
            {icon}
        </div>
        <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
            <p className="text-3xl font-bold text-slate-100"><AnimatedNumber value={value} /></p>
        </div>
    </motion.div>
);

// ─── Mini Bar Chart ───────────────────────────────────────────────────────────
const BarChart = ({ data, color }) => {
    const max = Math.max(...data.map(d => d.value), 1);
    return (
        <div className="flex items-end gap-1.5 h-full">
            {data.map((d, i) => {
                const h = Math.max((d.value / max) * 100, 4);
                return (
                    <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: i * 0.05, duration: 0.6, ease: 'easeOut' }}
                        className="flex-1 rounded-t-md relative group cursor-default"
                        style={{ background: `linear-gradient(to top, ${color}90, ${color})` }}
                    >
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] bg-slate-800 text-slate-200 px-1.5 py-0.5 rounded whitespace-nowrap pointer-events-none">
                            {d.label}: {d.value}
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
};

// ─── Donut Ring ───────────────────────────────────────────────────────────────
const DonutRing = ({ percentage, color, size = 120, stroke = 12 }) => {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (percentage / 100) * circ;
    return (
        <svg width={size} height={size} className="-rotate-90">
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth={stroke} />
            <motion.circle
                cx={size / 2} cy={size / 2} r={r} fill="none"
                stroke={color} strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={circ}
                initial={{ strokeDashoffset: circ }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                style={{ filter: `drop-shadow(0 0 6px ${color})` }}
            />
        </svg>
    );
};

// ─── Dept Progress Bars ───────────────────────────────────────────────────────
const DeptBar = ({ name, count, total, color, delay }) => {
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return (
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay }}>
            <div className="flex justify-between text-sm mb-1.5">
                <span className="text-slate-300 font-medium">{name || 'General'}</span>
                <span className="font-bold" style={{ color }}>{count} <span className="text-slate-500 font-normal">({pct}%)</span></span>
            </div>
            <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(to right, ${color}80, ${color})`, boxShadow: `0 0 8px ${color}60` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: delay + 0.2, duration: 0.8, ease: 'easeOut' }}
                />
            </div>
        </motion.div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/admin/analytics');
                const d = res.data;
                setStats({
                    totalCases: d.totalCases || 0,
                    criticalCases: d.criticalCases || 0,
                    totalUsers: d.totalUsers || 0,
                    totalRequests: d.totalRequests || 0,
                    completedReqs: d.completedRequests || 0,
                    activeReqs: (d.totalRequests || 0) - (d.completedRequests || 0),
                    departmentStats: d.departmentStats || [],
                    dailyCases: d.dailyCases || [],
                });
            } catch (err) {
                console.error(err);
                setError('Failed to load analytics data.');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-teal-500/30 border-t-teal-400 rounded-full animate-spin" />
                <p className="text-slate-400 text-sm">Loading analytics...</p>
            </div>
        </div>
    );
    if (error) return <div className="text-red-400 mt-10 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">{error}</div>;

    const totalDepts = stats.departmentStats.reduce((s, d) => s + d.count, 0) || 1;
    const completionPct = stats.totalRequests > 0 ? Math.round((stats.completedReqs / stats.totalRequests) * 100) : 0;
    const criticalPct = stats.totalCases > 0 ? Math.round((stats.criticalCases / stats.totalCases) * 100) : 0;

    const deptColors = ['#14b8a6', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#10b981'];

    // Build day-based bar chart data
    const barData = stats.dailyCases
        .sort((a, b) => a._id - b._id)
        .slice(-10)
        .map(d => ({ label: `Day ${d._id}`, value: d.cases }));

    return (
        <div className="max-w-7xl mx-auto pb-16">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-start mb-10">
                <div>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-blue-400 to-indigo-500">
                        Hospital Command Center
                    </h1>
                    <p className="text-slate-400 text-sm mt-2 border-l-2 border-teal-500 pl-3">
                        Real-time analytics · Live operations overview
                    </p>
                </div>
                <div className="text-right text-sm text-slate-500">
                    <p className="font-semibold text-slate-300">{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <p className="mt-0.5">Admin View</p>
                </div>
            </motion.div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                <StatCard icon={<FileText className="w-6 h-6" />} label="Total Cases" value={stats.totalCases} color="teal-400" glow="#14b8a6" delay={0} />
                <StatCard icon={<AlertTriangle className="w-6 h-6" />} label="Critical Cases" value={stats.criticalCases} color="red-400" glow="#ef4444" delay={0.1} />
                <StatCard icon={<Users className="w-6 h-6" />} label="Total Patients" value={stats.totalUsers} color="blue-400" glow="#3b82f6" delay={0.2} />
                <StatCard icon={<Layers className="w-6 h-6" />} label="Active Workflows" value={stats.activeReqs} color="amber-400" glow="#f59e0b" delay={0.3} />
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

                {/* Bar Chart — Case Activity */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="lg:col-span-2 glass-card border border-slate-700/50 p-6 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-lg text-slate-200 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-teal-400" /> Case Activity
                        </h3>
                        <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700/50">Last 10 days</span>
                    </div>
                    <div className="flex-1 h-52">
                        {barData.length > 0 ? (
                            <BarChart data={barData} color="#14b8a6" />
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-700/50 rounded-xl">
                                <Activity className="w-8 h-8 mb-2 opacity-40" />
                                <p className="text-sm">No case activity data yet</p>
                            </div>
                        )}
                    </div>
                    {barData.length > 0 && (
                        <div className="flex items-center gap-1 mt-4 flex-wrap">
                            {barData.map((d, i) => (
                                <span key={i} className="text-[10px] text-slate-500 flex-1 text-center">{d.label}</span>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Workflow Completion Rings */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="glass-card border border-slate-700/50 p-6 flex flex-col gap-6"
                >
                    <h3 className="font-semibold text-lg text-slate-200 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-emerald-400" /> Throughput
                    </h3>

                    <div className="flex flex-col items-center gap-2">
                        <div className="relative">
                            <DonutRing percentage={completionPct} color="#10b981" size={130} stroke={13} />
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-bold text-emerald-400">{completionPct}%</span>
                                <span className="text-[10px] text-slate-500">Completed</span>
                            </div>
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-semibold text-slate-300">Workflow Completion</p>
                            <p className="text-xs text-slate-500">{stats.completedReqs} of {stats.totalRequests} requests</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <div className="relative">
                            <DonutRing percentage={criticalPct} color="#ef4444" size={100} stroke={11} />
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-xl font-bold text-red-400">{criticalPct}%</span>
                                <span className="text-[10px] text-slate-500">Critical</span>
                            </div>
                        </div>
                        <div className="text-center">
                            <p className="text-sm font-semibold text-slate-300">Critical Case Rate</p>
                            <p className="text-xs text-slate-500">{stats.criticalCases} critical of {stats.totalCases}</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Department Workload */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="glass-card border border-slate-700/50 p-6"
                >
                    <h3 className="font-semibold text-lg text-slate-200 mb-6 flex items-center gap-2">
                        <Users className="w-5 h-5 text-blue-400" /> Department Workload
                    </h3>
                    <div className="space-y-4">
                        {stats.departmentStats.length > 0 ? stats.departmentStats.map((dept, i) => (
                            <DeptBar
                                key={dept._id || i}
                                name={dept._id || 'General'}
                                count={dept.count}
                                total={totalDepts}
                                color={deptColors[i % deptColors.length]}
                                delay={0.4 + i * 0.08}
                            />
                        )) : (
                            <div className="text-slate-500 text-sm text-center py-8 border-2 border-dashed border-slate-700/50 rounded-xl">
                                No department data available
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Quick Stats Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="glass-card border border-slate-700/50 p-6 flex flex-col"
                >
                    <h3 className="font-semibold text-lg text-slate-200 mb-6 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-purple-400" /> Operations Summary
                    </h3>
                    <div className="grid grid-cols-2 gap-4 flex-1">
                        {[
                            { label: 'Total Cases', value: stats.totalCases, color: '#14b8a6', icon: <FileText className="w-5 h-5" /> },
                            { label: 'Critical Cases', value: stats.criticalCases, color: '#ef4444', icon: <AlertTriangle className="w-5 h-5" /> },
                            { label: 'Total Workflows', value: stats.totalRequests, color: '#8b5cf6', icon: <Layers className="w-5 h-5" /> },
                            { label: 'Active Workflows', value: stats.activeReqs, color: '#f59e0b', icon: <Clock className="w-5 h-5" /> },
                            { label: 'Completed Workflows', value: stats.completedReqs, color: '#10b981', icon: <CheckCircle className="w-5 h-5" /> },
                            { label: 'Total Patients', value: stats.totalUsers, color: '#3b82f6', icon: <Users className="w-5 h-5" /> },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + i * 0.07 }}
                                className="rounded-2xl p-4 border border-slate-700/40 flex flex-col gap-2"
                                style={{ background: `${item.color}08` }}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-500 text-xs font-semibold uppercase tracking-wide">{item.label}</span>
                                    <span style={{ color: item.color }}>{item.icon}</span>
                                </div>
                                <p className="text-2xl font-bold text-slate-100"><AnimatedNumber value={item.value} /></p>
                                <div className="h-1 rounded-full" style={{ background: `${item.color}30` }}>
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{ background: item.color, boxShadow: `0 0 6px ${item.color}` }}
                                        initial={{ width: 0 }}
                                        animate={{ width: '100%' }}
                                        transition={{ delay: 0.6 + i * 0.07, duration: 0.8 }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AdminDashboard;
