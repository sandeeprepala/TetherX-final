import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, Layers, Users } from 'lucide-react';
import api from '../../services/api';

const DoctorDashboard = () => {
    const [stats, setStats] = useState({
        pendingCases: 0,
        myWorkflows: 0,
        totalResolved: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                if (!user) return;

                const [casesRes, reqsRes] = await Promise.all([
                    api.get('/cases/pending'),
                    api.get(`/request/user/${user.id}`)
                ]);

                const casesCount = casesRes.data.length || 0;

                let myWorkflowsCount = 0;
                let resolvedCount = 0;

                if (reqsRes.data && reqsRes.data.requests) {
                    const reqs = reqsRes.data.requests;
                    myWorkflowsCount = reqsRes.data.pendingRequestIds?.length || 0;
                    resolvedCount = reqs.filter(r => r.status === 'Completed').length;
                }

                setStats({
                    pendingCases: casesCount,
                    myWorkflows: myWorkflowsCount,
                    totalResolved: resolvedCount
                });
            } catch (err) {
                console.error("Failed to fetch doctor dashboard stats", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="text-slate-400 mt-10">Loading Doctor Dashboard...</div>;

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">Doctor Dashboard</h1>
                    <p className="text-slate-400 text-sm mt-1 border-l-2 border-teal-500 pl-2">Medical Personnel View</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard icon={<Activity />} label="Pending Triage Cases" value={stats.pendingCases} color="text-amber-400" />
                <StatCard icon={<Layers />} label="Actionable Workflows" value={stats.myWorkflows} color="text-teal-400" />
                <StatCard icon={<Clock />} label="Treated/Resolved" value={stats.totalResolved} color="text-blue-400" />
            </div>

            <div className="glass-card p-8 border border-slate-700/50 flex flex-col items-center justify-center h-64 text-center">
                <Users className="w-12 h-12 text-teal-500/50 mb-4" />
                <h3 className="text-xl font-bold text-slate-200">Welcome to MedFlow</h3>
                <p className="text-slate-400 mt-2 max-w-md">Navigate to the Cases tab to manage active patients in the triage queue, or view Workflows to approve stages in your department.</p>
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

export default DoctorDashboard;
