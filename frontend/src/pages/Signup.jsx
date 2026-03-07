import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, ArrowRight, Lock, Phone, User, Briefcase, BadgePlus } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        password: '',
        role: 'staff',
        specialization: '',
        experience: '',
        age: '',
        gender: 'Male'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await api.post('/auth/register', formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-navy-900 flex items-center justify-center relative overflow-hidden text-slate-100 py-12">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none z-0" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-xl z-10 p-6"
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

                    <h2 className="text-2xl font-bold text-center mb-2">Create an Account</h2>
                    <p className="text-sm text-slate-400 text-center mb-8">Register to access the healthcare operations platform</p>

                    {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-6 text-center">{error}</div>}

                    <form onSubmit={handleSignup} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Full Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="w-4 h-4 text-slate-500" />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all font-light"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>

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
                                    <Briefcase className="w-4 h-4 text-slate-500" />
                                </div>
                                <select
                                    value={formData.role}
                                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all font-light appearance-none"
                                >
                                    <option value="patient">Patient</option>
                                    <option value="staff">Hospital Staff</option>
                                    <option value="doctor">Doctor</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                        </div>

                        {formData.role === 'staff' && (
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Department</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Activity className="w-4 h-4 text-slate-500" />
                                    </div>
                                    <select
                                        value={formData.department}
                                        onChange={e => setFormData({ ...formData, department: e.target.value })}
                                        className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all font-light appearance-none"
                                    >
                                        <option value="">Select Department</option>
                                        <option value="Billing">Billing</option>
                                        <option value="Lab">Lab</option>
                                        <option value="Pharmacy">Pharmacy</option>
                                        <option value="Insurance">Insurance</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {formData.role === 'doctor' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Specialization</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <BadgePlus className="w-4 h-4 text-slate-500" />
                                        </div>
                                        <input
                                            type="text"
                                            className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 font-light"
                                            placeholder="Cardiology"
                                            value={formData.specialization}
                                            onChange={e => setFormData({ ...formData, specialization: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Experience (Yrs)</label>
                                    <input
                                        type="number"
                                        className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 font-light"
                                        placeholder="10"
                                        value={formData.experience}
                                        onChange={e => setFormData({ ...formData, experience: e.target.value })}
                                    />
                                </div>
                            </div>
                        )
                        }

                        {
                            formData.role !== 'doctor' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Age</label>
                                        <input
                                            type="number"
                                            className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 font-light"
                                            placeholder="30"
                                            value={formData.age}
                                            onChange={e => setFormData({ ...formData, age: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Gender</label>
                                        <select
                                            className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-3 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 font-light"
                                            value={formData.gender}
                                            onChange={e => setFormData({ ...formData, gender: e.target.value })}
                                        >
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                            )
                        }

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:opacity-90 transition-all shadow-[0_0_20px_rgba(14,165,233,0.2)] mt-6 disabled:opacity-50"
                        >
                            {loading ? 'Registering...' : 'Create Account'}
                            {!loading && <ArrowRight className="w-4 h-4" />}
                        </button>
                    </form >

                    <p className="text-center text-sm text-slate-400 mt-6 font-light">
                        Already have an account? <Link to="/login" className="text-teal-400 font-medium hover:underline">Log in</Link>
                    </p>
                </div >
            </motion.div >
        </div >
    );
};

export default Signup;
