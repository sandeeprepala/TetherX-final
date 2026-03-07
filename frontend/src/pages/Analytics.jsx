import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Activity, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';

const Analytics = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/admin/analytics');
                setStats(res.data);
            } catch (err) {
                console.error("Failed to fetch admin stats", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="text-teal-400 p-8">Loading Analytics...</div>;
    if (!stats) return <div className="text-red-400 p-8">Failed to load analytics data.</div>;

    const totalDepts = stats.departmentStats?.length || 0;
    const completedReqs = stats.completedRequests || 0;
    const totalReqs = stats.totalRequests || 0;
    const activeReqs = totalReqs - completedReqs;

    return (
        <div className="max-w-7xl mx-auto flex flex-col gap-6 min-h-full pb-10">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">Analytics</h2>
                    <p className="text-sm text-slate-400 mt-1">Hospital Operation Insights & Admin Dashboard</p>
                </div>
            </div>

            {/* Top Value Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard title="Total Cases" value={stats.totalCases} icon={<Activity className="w-5 h-5 text-amber-400" />} trend="Live" isPositive={true} />
                <MetricCard title="Active Departments" value={totalDepts} icon={<Users className="w-5 h-5 text-indigo-400" />} trend="Stable" isPositive={true} />
                <MetricCard title="Workflows Resolved" value={completedReqs} icon={<CheckCircle className="w-5 h-5 text-teal-400" />} trend={(totalReqs > 0 ? Math.round((completedReqs / totalReqs) * 100) : 0) + '% Completion rate'} isPositive={true} />
                <MetricCard title="Critical Cases" value={stats.criticalCases} icon={<TrendingUp className="w-5 h-5 text-red-400" />} trend="Requires attention" isPositive={false} />
            </div>

            {/* Main Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">

                {/* Main Line Chart */}
                <div className="lg:col-span-2 glass-card p-6 border border-slate-700/50 flex flex-col min-h-[400px]">
                    <h3 className="text-lg font-bold mb-6 text-slate-200">Patient Case Volume (Daily)</h3>
                    <div className="flex-1 border-b border-l border-slate-700 relative flex items-end pt-8 pb-2 px-4 gap-6">
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-slate-800/80"></div>
                        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-slate-800/80"></div>
                        <div className="absolute top-2/4 left-0 w-full h-[1px] bg-slate-800/80"></div>
                        <div className="absolute top-3/4 left-0 w-full h-[1px] bg-slate-800/80"></div>

                        {(stats.dailyCases || []).length > 0 ? stats.dailyCases.slice(-10).map((d, i) => {
                            const maxVal = Math.max(...stats.dailyCases.map(dc => dc.cases)) || 1;
                            const h = (d.cases / maxVal) * 100;
                            return (
                                <motion.div
                                    key={d._id || i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 1, delay: i * 0.1 }}
                                    className="flex-1 bg-gradient-to-t from-teal-600/40 to-blue-500/80 relative rounded-t-sm group"
                                >
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-teal-300 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 py-1 px-2 rounded">{d.cases}</div>
                                </motion.div>
                            )
                        }) : (
                            <div className="w-full text-center text-slate-500 my-auto">No Daily Volume Data</div>
                        )}
                    </div>
                    <div className="flex justify-between mt-4 text-xs font-medium text-slate-500 px-4">
                        {(stats.dailyCases || []).length > 0 ? stats.dailyCases.slice(-10).map((d, i) => (
                            <span key={i}>Day {d._id || '?'}</span>
                        )) : <span>-</span>}
                    </div>
                </div>

                {/* Small Pie Chart (Mockup representation of Department Stats) */}
                <div className="glass-card p-6 border border-slate-700/50 flex flex-col min-h-[400px]">
                    <h3 className="text-lg font-bold mb-6 text-slate-200">Department Volume</h3>
                    <div className="flex-1 flex items-center justify-center relative">
                        <div className="w-48 h-48 rounded-full border-[1.5rem] border-slate-800 relative">
                            {/* Visual slices placeholder */}
                            <div className="absolute inset-0 border-[1.5rem] border-teal-500 rounded-full" style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 100%, 0 100%)' }}></div>
                            <div className="absolute inset-0 border-[1.5rem] border-blue-500 rounded-full" style={{ clipPath: 'polygon(50% 50%, 0 100%, 0 0)' }}></div>
                            <div className="absolute inset-0 border-[1.5rem] border-amber-500 rounded-full" style={{ clipPath: 'polygon(50% 50%, 0 0, 100% 0)' }}></div>
                        </div>
                        <div className="absolute text-center flex flex-col justify-center items-center">
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">{stats.totalCases}</span>
                            <span className="text-xs text-slate-400">Total Cases</span>
                        </div>
                    </div>
                    <div className="mt-8 space-y-3 overflow-y-auto max-h-32">
                        {(stats.departmentStats || []).map((dept, i) => {
                            const colors = ['bg-teal-500', 'bg-blue-500', 'bg-amber-500', 'bg-indigo-500', 'bg-pink-500'];
                            const c = colors[i % colors.length];
                            const pct = Math.round((dept.count / (stats.totalCases || 1)) * 100);
                            return (
                                <div key={dept._id} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2"><div className={`w-3 h-3 ${c} rounded-full`}></div> {dept._id || 'General'}</div>
                                    <span className="font-bold text-slate-300">{pct}%</span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, icon, trend, isPositive }) => (
    <div className="glass-card p-5 border border-slate-700/50 hover:-translate-y-1 transition-transform">
        <div className="flex justify-between items-start mb-4">
            <h4 className="text-slate-400 text-sm font-medium">{title}</h4>
            <div className="p-2 bg-slate-800/80 rounded-lg">{icon}</div>
        </div>
        <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-100 font-sans tracking-tight">{value}</span>
            <span className={`text-xs font-semibold ${isPositive ? 'text-emerald-400' : 'text-amber-400'}`}>{trend}</span>
        </div>
    </div>
);

export default Analytics;
