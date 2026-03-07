import React, { useState, useEffect } from 'react';
import { Layers, Activity, User, CreditCard } from 'lucide-react';
import api from '../services/api';
import { motion } from 'framer-motion';

const MOCK_BOARD = {
    New: [
        { id: 'CAS-1004', dept: 'Orthopedics', doctor: 'Unassigned', priority: 'Low' },
        { id: 'CAS-1005', dept: 'Cardiology', doctor: 'Dr. Smith', priority: 'High' }
    ],
    DeptAssigned: [
        { id: 'CAS-1006', dept: 'Neurology', doctor: 'Dr. Allen', priority: 'Medium' }
    ],
    InReview: [
        { id: 'CAS-1002', dept: 'Cardiology', doctor: 'Dr. Smith', priority: 'High' }
    ],
    Resolved: [
        { id: 'CAS-1003', dept: 'Neurology', doctor: 'Dr. Allen', priority: 'Medium' }
    ]
};

const Workflows = () => {
    const [board, setBoard] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [userAuth, setUserAuth] = useState(null);
    const [userRole, setUserRole] = useState('');

    const fetchWorkflows = async () => {
        try {
            setLoading(true);
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                setError('User not logged in');
                setLoading(false);
                return;
            }
            const user = JSON.parse(userStr);
            setUserAuth(user);

            const { data } = await api.get(`/request/user/${user.id}`);
            const fetchedRole = data.user?.role || user.role;
            setUserRole(fetchedRole);
            const isPatient = fetchedRole === 'patient';
            const pendingIds = data.pendingRequestIds || [];

            const newBoard = {
                ActionRequired: [],
                Tracking: [],
                Completed: []
            };

            (data.requests || []).forEach(req => {
                const isPendingForMe = pendingIds.includes(req._id);

                // Find currently active stage name if tracking
                const currentStageObj = req.stages?.find(s => s.order === req.currentStageIndex);
                const activeDept = currentStageObj ? currentStageObj.department : '';

                const mappedReq = {
                    id: req._id,
                    dept: req.workflowType,
                    patient: req.patientName,
                    status: req.status,
                    activeDept,
                    isPendingForMe,
                    fullReq: req
                };

                if (req.status === 'Completed') {
                    newBoard.Completed.push(mappedReq);
                } else if (isPatient) {
                    // Patient sees all their opens in Tracking
                    newBoard.Tracking.push(mappedReq);
                } else {
                    if (isPendingForMe) {
                        newBoard.ActionRequired.push(mappedReq);
                    } else {
                        newBoard.Tracking.push(mappedReq);
                    }
                }
            });

            if (isPatient) {
                delete newBoard.ActionRequired; // patients don't approve things
            }

            setBoard(newBoard);
        } catch (err) {
            console.error("Failed to fetch workflows:", err);
            setError("Failed to load workflows.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWorkflows();
    }, []);

    const handleApprove = async (reqId) => {
        try {
            await api.put('/request/approve', { requestId: reqId });
            fetchWorkflows();
        } catch (err) {
            alert(err.response?.data || "Failed to approve stage");
        }
    };

    if (error) {
        return <div className="p-8 text-red-500">{error}</div>;
    }

    return (
        <div className="max-w-[1400px] h-[calc(100vh-8rem)] flex flex-col">
            <div className="mb-6">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">Workflows Board</h2>
                <p className="text-sm text-slate-400 mt-1">Track case progression across departments</p>
            </div>

            {loading ? (
                <div className="flex-1 flex justify-center items-center text-teal-400">Loading workflows...</div>
            ) : (
                <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
                    {Object.entries(board).map(([colId, cases]) => (
                        <div key={colId} className="w-80 shrink-0 flex flex-col glass-card border-t-4 border-t-teal-500/50 bg-slate-900/60 p-4 border-slate-700/50">
                            <h3 className="font-semibold text-slate-300 uppercase tracking-wider text-sm mb-4 flex justify-between items-center">
                                {colId.replace(/([A-Z])/g, ' $1').trim()}
                                <span className="bg-slate-800 text-teal-400 rounded-full px-2 py-0.5 text-xs font-bold">{cases.length}</span>
                            </h3>

                            <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
                                {cases.map((c) => (
                                    <motion.div
                                        key={c.id}
                                        layoutId={c.id}
                                        className="bg-slate-800/80 p-4 border border-slate-700/50 rounded-xl hover:border-teal-500/30 transition-colors shadow-lg"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <span className="text-sm font-bold text-teal-400">REQ-{c.id.slice(-4).toUpperCase()}</span>
                                            <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded border ${c.status === 'Completed' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' : 'text-amber-400 border-amber-500/20 bg-amber-500/10'
                                                }`}>
                                                {c.status}
                                            </span>
                                        </div>
                                        <div className="space-y-1.5 text-xs text-slate-400 font-medium mb-3">
                                            <div className="flex items-center gap-2"><Activity className="w-3.5 h-3.5 text-slate-500" /> {c.dept}</div>
                                            <div className="flex items-center gap-2"><User className="w-3.5 h-3.5 text-slate-500" /> {c.patient}</div>
                                            {c.status !== 'Completed' && (
                                                <div className="flex items-center gap-2 text-teal-500/70"><Layers className="w-3.5 h-3.5" /> Waiting At: {c.activeDept || 'Next Stage'}</div>
                                            )}
                                        </div>

                                        {colId === 'ActionRequired' && (
                                            <button
                                                onClick={() => handleApprove(c.id)}
                                                className="w-full py-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 text-xs font-semibold rounded transition"
                                            >
                                                Approve Stage
                                            </button>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Workflows;
