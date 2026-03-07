import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, ArrowRight, Lock, Phone, User } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';

const Login = () => {
    const [formData, setFormData] = useState({ phone: '', password: '', role: 'staff' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', formData);
            // Assuming token is set in cookies by backend as per authController.js
            // and user detail stored:
            localStorage.setItem('user', JSON.stringify(data));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-navy-900 flex items-center justify-center relative overflow-hidden text-slate-100">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[600px] bg-teal-500/10 blur-[150px] rounded-full pointer-events-none z-0" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md z-10 p-6"
            >
                <div className="glass-card p-8 rounded-2xl w-full">
                    <div className="flex justify-center mb-8">
                        <div className="flex items-center gap-2">
                            <div className="relative w-10 h-10 rounded-lg bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center p-[1px]">
                                <div className="w-full h-full bg-navy-900 rounded-[7px] flex items-center justify-center">
                                    <Activity className="w-5 h-5 text-teal-400" />
                                </div>
                            </div>
                            <span className="font-bold text-2xl tracking-tight">MedFlow <span className="text-teal-400">AI</span></span>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-center mb-2">Welcome Back</h2>
                    <p className="text-sm text-slate-400 text-center mb-6">Enter your credentials to access the portal</p>

                    {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-6 text-center">{error}</div>}

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Phone Number</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Phone className="w-4 h-4 text-slate-500" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all font-light"
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="w-4 h-4 text-slate-500" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all font-light"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Role</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="w-4 h-4 text-slate-500" />
                                </div>
                                <select
                                    value={formData.role}
                                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all font-light appearance-none"
                                >
                                    <option value="admin">Admin</option>
                                    <option value="doctor">Doctor</option>
                                    <option value="staff">Hospital Staff</option>
                                    <option value="patient">Patient</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:opacity-90 transition-all shadow-[0_0_20px_rgba(14,165,233,0.2)] mt-6 disabled:opacity-50"
                        >
                            {loading ? 'Authenticating...' : 'Sign In'}
                            {!loading && <ArrowRight className="w-4 h-4" />}
                        </button>
                    </form>

                    <p className="text-center text-sm text-slate-400 mt-6 font-light">
                        Don't have an account? <Link to="/signup" className="text-teal-400 font-medium hover:underline">Request access</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
