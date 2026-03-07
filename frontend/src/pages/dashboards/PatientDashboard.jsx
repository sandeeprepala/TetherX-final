import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, HeartPulse, Stethoscope, Plus, FileText } from 'lucide-react';
import api from '../../services/api';

const PatientDashboard = () => {
    const [stats, setStats] = useState({
        activeRequests: 0,
        completedRequests: 0,
    });
    const [cases, setCases] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [workflowType, setWorkflowType] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState({ type: '', text: '' });

    const fetchData = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user) return;

            const [reqsRes, casesRes, templatesRes] = await Promise.all([
                api.get(`/request/user/${user.id}`),
                api.get('/cases/patient'),
                api.get('/request/templates')
            ]);

            const reqsData = reqsRes.data;
            if (reqsData && reqsData.requests) {
                const reqs = reqsData.requests;
                const completed = reqs.filter(r => r.status === 'Completed').length;

                setStats({
                    activeRequests: reqs.length - completed,
                    completedRequests: completed
                });
            }

            if (casesRes.data) {
                setCases(casesRes.data);
            }
            if (templatesRes.data) {
                setTemplates(templatesRes.data);
            }
        } catch (err) {
            console.error("Failed to fetch patient data", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateWorkflow = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMsg({ type: '', text: '' });

        try {
            await api.post('/request', { workflowType });
            setMsg({ type: 'success', text: `Workflow "${workflowType}" created successfully!` });
            setWorkflowType('');
            fetchData(); // Refresh counts
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data || 'Failed to create workflow. Check if template exists.' });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="text-slate-400 mt-10">Loading Patient View...</div>;

    const user = JSON.parse(localStorage.getItem('user')) || { name: 'Patient' };

    return (
        <div className="max-w-7xl mx-auto pb-12">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">Patient Dashboard</h1>
                    <p className="text-slate-400 text-sm mt-1 border-l-2 border-teal-500 pl-2">Welcome Back, {user.name}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
                <StatCard icon={<Stethoscope />} label="My Active Workflows" value={stats.activeRequests} color="text-amber-400" />
                <StatCard icon={<HeartPulse />} label="Completed Workflows" value={stats.completedRequests} color="text-teal-400" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Workflow Creator */}
                <div className="glass-card p-6 border border-slate-700/50 lg:col-span-1 h-fit">
                    <h3 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                        <Plus className="w-5 h-5 text-teal-400" /> Start New Workflow
                    </h3>

                    <form onSubmit={handleCreateWorkflow} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Workflow Template</label>
                            <select
                                required
                                value={workflowType}
                                onChange={e => setWorkflowType(e.target.value)}
                                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all font-light appearance-none"
                            >
                                <option value="" disabled>Select a capability...</option>
                                {templates.map(t => (
                                    <option key={t._id} value={t.name}>{t.name}</option>
                                ))}
                            </select>
                        </div>
                        {msg.text && (
                            <div className={`p-3 rounded-lg text-sm ${msg.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                                {msg.text}
                            </div>
                        )}
                        <button
                            type="submit"
                            disabled={submitting || !workflowType}
                            className="w-full inline-flex items-center justify-center py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:opacity-90 transition-all shadow-[0_0_15px_rgba(20,184,166,0.2)] disabled:opacity-50"
                        >
                            {submitting ? 'Creating...' : 'Initialize Request'}
                        </button>
                    </form>
                </div>

                {/* Patient Case History */}
                <div className="glass-card p-6 border border-slate-700/50 lg:col-span-2">
                    <h3 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-400" /> My Medical Cases
                    </h3>

                    <div className="overflow-x-auto">
                        {cases.length > 0 ? (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-700/50 text-slate-400 text-sm">
                                        <th className="py-3 px-4 font-medium">Symptoms</th>
                                        <th className="py-3 px-4 font-medium">Department</th>
                                        <th className="py-3 px-4 font-medium">Severity</th>
                                        <th className="py-3 px-4 font-medium">Status</th>
                                        <th className="py-3 px-4 font-medium">Doctor</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cases.map((c) => (
                                        <tr key={c._id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors text-sm">
                                            <td className="py-3 px-4 text-slate-200 max-w-[150px] truncate" title={c.symptoms}>{c.symptoms}</td>
                                            <td className="py-3 px-4 text-slate-300">{c.department || 'General'}</td>
                                            <td className="py-3 px-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${c.severity === 'Severe' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                    c.priorityLevel === 'critical' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                                        'bg-teal-500/10 text-teal-400 border-teal-500/20'
                                                    }`}>
                                                    {c.severity}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4">
                                                <span className={`flex items-center gap-1.5 ${c.status === 'treated' ? 'text-emerald-400' : 'text-amber-400'}`}>
                                                    {c.status === 'treated' ? <HeartPulse className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                                                    <span className="capitalize">{c.status}</span>
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-slate-400">
                                                {c.prescription?.doctorId?.name ? `Dr. ${c.prescription.doctorId.name}` : 'Unassigned'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-slate-700/50 rounded-xl">
                                <Activity className="w-8 h-8 text-slate-600 mb-2" />
                                <p className="text-slate-400">No medical cases found on record.</p>
                            </div>
                        )}
                    </div>
                </div>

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

export default PatientDashboard;
