import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ListTodo, CheckCircle } from 'lucide-react';
import api from '../../services/api';

const StaffDashboard = () => {
    const [stats, setStats] = useState({
        pendingReqs: 0,
        completedReqs: 0,
        department: 'Staff'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                if (!user) return;

                const res = await api.get(`/request/user/${user.id}`);
                const data = res.data;

                if (data && data.requests) {
                    const reqs = data.requests;
                    const pendingCount = data.pendingRequestIds?.length || 0;
                    const completedCount = reqs.filter(r => r.status === 'Completed').length;

                    setStats({
                        pendingReqs: pendingCount,
                        completedReqs: completedCount,
                        department: user.role.charAt(0).toUpperCase() + user.role.slice(1) // Lab, Billing etc.
                    });
                }
            } catch (err) {
                console.error("Failed to fetch staff dashboard stats", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="text-slate-400 mt-10">Loading Staff Dashboard...</div>;

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">Staff Dashboard</h1>
                    <p className="text-slate-400 text-sm mt-1 border-l-2 border-teal-500 pl-2">{stats.department} Department</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <StatCard icon={<ListTodo />} label="Actionable Backlog" value={stats.pendingReqs} color="text-amber-400" />
                <StatCard icon={<CheckCircle />} label="Approved Stages" value={stats.completedReqs} color="text-teal-400" />
            </div>

            <div className="glass-card p-8 border border-slate-700/50 flex flex-col items-center justify-center h-64 text-center">
                <Briefcase className="w-12 h-12 text-blue-500/50 mb-4" />
                <h3 className="text-xl font-bold text-slate-200">Department Queue Active</h3>
                <p className="text-slate-400 mt-2 max-w-md">Check the Workflows tab to approve the next stage of incoming requests routed to {stats.department}.</p>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 flex items-center gap-4 hover:bg-slate-800/60 transition-colors border border-slate-700/50"
    >
        <div className={`p-3 rounded-xl bg-slate-800/80 ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-400 font-medium">{label}</p>
            <p className="text-2xl font-bold font-sans text-slate-100">{value}</p>
        </div>
    </motion.div>
);

export default StaffDashboard;
