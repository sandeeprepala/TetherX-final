import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Plus, Bot, HeartPulse, Clock, ChevronRight, X, AlertTriangle, Stethoscope, Pill } from 'lucide-react';
import api from '../services/api';

// ─── Patient View ────────────────────────────────────────────────────────────
const PatientCases = () => {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCase, setSelectedCase] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState('');
    const [form, setForm] = useState({
        symptoms: '',
        severity: 'mild',
        sinceDays: 1,
        previousMedication: false,
        medicationsTaken: '',
        department: ''
    });

    const fetchCases = async () => {
        try {
            setLoading(true);
            const res = await api.get('/cases/patient');
            setCases(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCases(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMsg('');
        try {
            await api.post('/cases', {
                symptoms: form.symptoms.split(',').map(s => s.trim()).filter(Boolean),
                severity: form.severity,
                sinceDays: Number(form.sinceDays),
                previousMedication: form.previousMedication,
                medicationsTaken: form.medicationsTaken.split(',').map(s => s.trim()).filter(Boolean),
                department: form.department || undefined
            });
            setMsg('Case submitted successfully! A doctor will review shortly.');
            setShowForm(false);
            setForm({ symptoms: '', severity: 'mild', sinceDays: 1, previousMedication: false, medicationsTaken: '', department: '' });
            fetchCases();
        } catch (err) {
            setMsg(err.response?.data?.message || 'Failed to submit case.');
        } finally {
            setSubmitting(false);
        }
    };

    const getPriorityColor = (p) => {
        switch (p?.toLowerCase()) {
            case 'critical': return 'text-red-400 border-red-500/20 bg-red-500/10';
            case 'high': return 'text-orange-400 border-orange-500/20 bg-orange-500/10';
            case 'medium': return 'text-amber-400 border-amber-500/20 bg-amber-500/10';
            default: return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10';
        }
    };

    return (
        <div className="max-w-7xl mx-auto pb-12">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">My Cases</h1>
                    <p className="text-slate-400 text-sm mt-1 border-l-2 border-teal-500 pl-2">Submit medical cases and track doctor responses</p>
                </div>
                <button
                    onClick={() => { setShowForm(v => !v); setMsg(''); }}
                    className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl text-sm font-semibold shadow-[0_0_20px_rgba(20,184,166,0.25)] hover:opacity-90 transition-all"
                >
                    <Plus className="w-4 h-4" /> New Case
                </button>
            </div>

            {msg && (
                <div className={`mb-6 p-4 rounded-xl text-sm border ${msg.includes('success') ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                    {msg}
                </div>
            )}

            {/* New Case Form */}
            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        className="glass-card border border-slate-700/50 p-6 mb-8"
                    >
                        <h3 className="font-semibold text-slate-200 mb-5 flex items-center gap-2 text-lg">
                            <Stethoscope className="w-5 h-5 text-teal-400" /> Submit a New Medical Case
                        </h3>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Symptoms <span className="text-slate-500">(comma separated)</span></label>
                                <input
                                    required
                                    value={form.symptoms}
                                    onChange={e => setForm({ ...form, symptoms: e.target.value })}
                                    placeholder="e.g. fever, headache, cough"
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Severity</label>
                                <select
                                    value={form.severity}
                                    onChange={e => setForm({ ...form, severity: e.target.value })}
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all appearance-none"
                                >
                                    <option value="mild">Mild</option>
                                    <option value="moderate">Moderate</option>
                                    <option value="severe">Severe</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Days Since Onset</label>
                                <input
                                    type="number"
                                    min={1}
                                    required
                                    value={form.sinceDays}
                                    onChange={e => setForm({ ...form, sinceDays: e.target.value })}
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Department <span className="text-slate-500">(optional)</span></label>
                                <select
                                    value={form.department}
                                    onChange={e => setForm({ ...form, department: e.target.value })}
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all appearance-none"
                                >
                                    <option value="">General / Let Doctor Decide</option>
                                    <option value="Cardiology">Cardiology</option>
                                    <option value="Neurology">Neurology</option>
                                    <option value="Orthopedics">Orthopedics</option>
                                    <option value="General Medicine">General Medicine</option>
                                    <option value="Pediatrics">Pediatrics</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Prior Medications Taken <span className="text-slate-500">(comma separated)</span></label>
                                <input
                                    value={form.medicationsTaken}
                                    onChange={e => setForm({ ...form, medicationsTaken: e.target.value })}
                                    placeholder="e.g. Paracetamol, Ibuprofen"
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all"
                                />
                            </div>
                            <div className="flex items-center gap-3 pt-5">
                                <input
                                    type="checkbox"
                                    id="prevMed"
                                    checked={form.previousMedication}
                                    onChange={e => setForm({ ...form, previousMedication: e.target.checked })}
                                    className="w-4 h-4 rounded accent-teal-500"
                                />
                                <label htmlFor="prevMed" className="text-sm text-slate-300">Has previous medication history</label>
                            </div>
                            <div className="md:col-span-2 flex gap-3 pt-2">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                >
                                    {submitting ? 'Submitting...' : 'Submit Case'}
                                </button>
                                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 bg-slate-800 text-slate-300 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-all border border-slate-700/50">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Cases List + Detail Split */}
            <div className="flex gap-6 h-[calc(100vh-18rem)]">
                {/* List */}
                <div className={`flex flex-col glass-card border border-slate-700/50 p-4 overflow-y-auto gap-3 transition-all ${selectedCase ? 'w-1/2' : 'w-full'}`}>
                    {loading ? (
                        <div className="flex-1 flex items-center justify-center text-slate-400">Loading your cases...</div>
                    ) : cases.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-700/50 rounded-xl">
                            <FileText className="w-10 h-10 text-slate-600 mb-3" />
                            <p className="text-slate-400 font-medium">No cases yet</p>
                            <p className="text-slate-500 text-sm mt-1">Click "New Case" to submit your first medical case</p>
                        </div>
                    ) : cases.map(c => (
                        <motion.div
                            key={c._id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={() => setSelectedCase(c._id === selectedCase?._id ? null : c)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all hover:border-teal-500/30 ${selectedCase?._id === c._id ? 'bg-teal-500/5 border-teal-500/30' : 'bg-slate-800/40 border-slate-700/50'}`}
                        >
                            <div className="flex justify-between items-start gap-3">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <span className="text-xs font-bold text-teal-400">CAS-{c._id.slice(-5).toUpperCase()}</span>
                                        {c.emergency && <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 border border-red-500/20 font-bold">EMERGENCY</span>}
                                    </div>
                                    <p className="text-sm text-slate-200 font-medium truncate">{Array.isArray(c.symptoms) ? c.symptoms.join(', ') : c.symptoms}</p>
                                    <p className="text-xs text-slate-500 mt-1">{new Date(c.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                                </div>
                                <div className="flex flex-col items-end gap-2 shrink-0">
                                    <span className={`text-[10px] px-2 py-1 rounded-full border font-bold uppercase ${getPriorityColor(c.priorityLevel)}`}>{c.priorityLevel || 'low'}</span>
                                    <span className={`text-[10px] flex items-center gap-1 font-medium ${c.status === 'treated' ? 'text-emerald-400' : 'text-amber-400'}`}>
                                        {c.status === 'treated' ? <HeartPulse className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                        {c.status === 'treated' ? 'Treated' : 'Pending'}
                                    </span>
                                </div>
                                <ChevronRight className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${selectedCase?._id === c._id ? 'rotate-90 text-teal-400' : ''}`} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Detail Panel */}
                <AnimatePresence>
                    {selectedCase && (
                        <motion.div
                            key="detail"
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 24 }}
                            className="w-1/2 glass-card border border-slate-700/50 p-6 overflow-y-auto flex flex-col gap-5 relative"
                        >
                            <button onClick={() => setSelectedCase(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>

                            <div>
                                <h3 className="text-xl font-bold text-slate-100">CAS-{selectedCase._id.slice(-5).toUpperCase()}</h3>
                                <p className="text-xs text-slate-500 mt-1">{new Date(selectedCase.createdAt).toLocaleString()}</p>
                            </div>

                            <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 p-4 space-y-2 text-sm">
                                <p className="text-xs uppercase text-slate-500 font-bold tracking-widest mb-2">Patient Info</p>
                                <p><span className="text-slate-400">Symptoms: </span><span className="text-slate-200">{Array.isArray(selectedCase.symptoms) ? selectedCase.symptoms.join(', ') : selectedCase.symptoms}</span></p>
                                <p><span className="text-slate-400">Severity: </span><span className="capitalize text-slate-200">{selectedCase.severity}</span></p>
                                <p><span className="text-slate-400">Since: </span><span className="text-slate-200">{selectedCase.sinceDays} day(s)</span></p>
                                <p><span className="text-slate-400">Department: </span><span className="text-slate-200">{selectedCase.department || 'General'}</span></p>
                                {selectedCase.medicationsTaken?.length > 0 &&
                                    <p><span className="text-slate-400">Prior Meds: </span><span className="text-slate-200">{selectedCase.medicationsTaken.join(', ')}</span></p>}
                                {selectedCase.emergency &&
                                    <p className="text-red-400 font-bold flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> Emergency Case</p>}
                            </div>

                            {selectedCase.aiRecommendation?.medicines?.length > 0 && (
                                <div className="bg-teal-900/20 border border-teal-500/20 rounded-xl p-4 text-sm">
                                    <p className="text-xs uppercase text-teal-400 font-bold tracking-widest mb-2 flex items-center gap-1.5"><Bot className="w-3.5 h-3.5" /> AI Recommendations</p>
                                    <p><span className="text-slate-400">Medicines: </span><span className="text-teal-100">{selectedCase.aiRecommendation.medicines.join(', ')}</span></p>
                                    {selectedCase.aiRecommendation.reasons?.length > 0 && <p className="mt-1 text-slate-400">{selectedCase.aiRecommendation.reasons.join(' ')}</p>}
                                    {selectedCase.aiRecommendation.confidence && <p className="mt-1 text-slate-500">Confidence: {selectedCase.aiRecommendation.confidence}%</p>}
                                </div>
                            )}

                            {selectedCase.status === 'treated' && selectedCase.prescription ? (
                                <div className="bg-emerald-900/20 border border-emerald-500/20 rounded-xl p-4 text-sm">
                                    <p className="text-xs uppercase text-emerald-400 font-bold tracking-widest mb-2 flex items-center gap-1.5"><Pill className="w-3.5 h-3.5" /> Doctor's Prescription</p>
                                    <p><span className="text-slate-400">Doctor: </span><span className="text-slate-200">Dr. {selectedCase.prescription?.doctorId?.name || 'Assigned'}</span></p>
                                    {selectedCase.prescription?.notes && <p className="mt-2 text-slate-300">{selectedCase.prescription.notes}</p>}
                                    {selectedCase.prescription?.medicines?.length > 0 && (
                                        <div className="mt-3 space-y-1.5">
                                            {selectedCase.prescription.medicines.map((m, i) => (
                                                <div key={i} className="bg-slate-800/40 rounded-lg px-3 py-1.5 flex justify-between text-xs">
                                                    <span className="text-slate-200 font-medium">{m.name}</span>
                                                    <span className="text-slate-400">{m.dosage} · {m.duration}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="bg-amber-900/10 border border-amber-500/20 rounded-xl p-4 text-sm text-amber-400/80 flex items-center gap-2">
                                    <Clock className="w-4 h-4 shrink-0" /> Waiting for doctor review...
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

// ─── Doctor View ─────────────────────────────────────────────────────────────
const DoctorCases = () => {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCase, setSelectedCase] = useState(null);
    const [treating, setTreating] = useState(false);
    const [treatMsg, setTreatMsg] = useState('');
    const [prescription, setPrescription] = useState({ notes: '', medicines: [{ name: '', dosage: '', duration: '' }] });

    const fetchCases = async () => {
        try {
            setLoading(true);
            const res = await api.get('/cases/pending');
            setCases(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCases(); }, []);

    const addMedicine = () => setPrescription(p => ({ ...p, medicines: [...p.medicines, { name: '', dosage: '', duration: '' }] }));

    const updateMedicine = (i, field, val) => setPrescription(p => {
        const meds = [...p.medicines];
        meds[i] = { ...meds[i], [field]: val };
        return { ...p, medicines: meds };
    });

    const handleTreat = async (e) => {
        e.preventDefault();
        setTreating(true);
        setTreatMsg('');
        try {
            await api.put(`/cases/treat/${selectedCase._id}`, prescription);
            setTreatMsg('Case treated successfully!');
            setSelectedCase(null);
            fetchCases();
        } catch (err) {
            setTreatMsg(err.response?.data?.message || 'Failed to update case.');
        } finally {
            setTreating(false);
        }
    };

    const getPriorityColor = (p) => {
        switch (p?.toLowerCase()) {
            case 'critical': return 'text-red-400 border-red-500/20 bg-red-500/10';
            case 'high': return 'text-orange-400 border-orange-500/20 bg-orange-500/10';
            case 'medium': return 'text-amber-400 border-amber-500/20 bg-amber-500/10';
            default: return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10';
        }
    };

    return (
        <div className="max-w-7xl mx-auto pb-12 flex gap-6 h-[calc(100vh-8rem)]">
            {/* Triage Queue */}
            <div className={`flex flex-col glass-card border border-slate-700/50 p-6 overflow-hidden transition-all ${selectedCase ? 'w-1/2' : 'w-full'}`}>
                <div className="mb-6">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">Triage Queue</h1>
                    <p className="text-slate-400 text-sm mt-1 border-l-2 border-teal-500 pl-2">Pending cases sorted by severity &amp; priority</p>
                </div>

                {treatMsg && (
                    <div className="mb-4 p-3 rounded-xl text-sm bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{treatMsg}</div>
                )}

                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                    {loading ? (
                        <div className="flex items-center justify-center h-32 text-slate-400">Loading cases...</div>
                    ) : cases.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-32 text-slate-500">
                            <HeartPulse className="w-8 h-8 mb-2 text-slate-600" />
                            <p>No pending cases 🎉</p>
                        </div>
                    ) : cases.map(c => (
                        <motion.div
                            key={c._id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onClick={() => { setSelectedCase(c._id === selectedCase?._id ? null : c); setTreatMsg(''); setPrescription({ notes: '', medicines: [{ name: '', dosage: '', duration: '' }] }); }}
                            className={`p-4 rounded-xl border cursor-pointer transition-all hover:border-teal-500/30 ${selectedCase?._id === c._id ? 'bg-teal-500/5 border-teal-500/30' : 'bg-slate-800/40 border-slate-700/50'}`}
                        >
                            <div className="flex justify-between items-start gap-2">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-bold text-teal-400">CAS-{c._id.slice(-5).toUpperCase()}</span>
                                        {c.emergency && <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/15 text-red-400 border border-red-500/20 font-bold">EMERGENCY</span>}
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold uppercase ${getPriorityColor(c.priorityLevel)}`}>{c.priorityLevel || 'low'}</span>
                                    </div>
                                    <p className="text-sm font-semibold text-slate-200">{c.patientId?.name || 'Unknown Patient'}</p>
                                    <p className="text-xs text-slate-400 mt-0.5 truncate">{Array.isArray(c.symptoms) ? c.symptoms.join(', ') : c.symptoms}</p>
                                    <p className="text-xs text-slate-500 mt-1">{c.department || 'General'} · {new Date(c.createdAt).toLocaleDateString()}</p>
                                </div>
                                <ChevronRight className={`w-4 h-4 text-slate-500 shrink-0 mt-1 transition-transform ${selectedCase?._id === c._id ? 'rotate-90 text-teal-400' : ''}`} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Treat Case Panel */}
            <AnimatePresence>
                {selectedCase && (
                    <motion.div
                        key="treat"
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        className="w-1/2 glass-card border border-slate-700/50 p-6 overflow-y-auto flex flex-col gap-5 relative"
                    >
                        <button onClick={() => setSelectedCase(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors">
                            <X className="w-5 h-5" />
                        </button>

                        <div>
                            <h3 className="text-xl font-bold text-slate-100">CAS-{selectedCase._id.slice(-5).toUpperCase()}</h3>
                            <p className="text-sm text-slate-400 mt-0.5">Patient: <span className="text-slate-200">{selectedCase.patientId?.name || 'Unknown'}</span></p>
                        </div>

                        {/* Case Details */}
                        <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 p-4 space-y-1.5 text-sm">
                            <p className="text-xs uppercase text-slate-500 font-bold tracking-widest mb-2">Case Details</p>
                            <p><span className="text-slate-400">Symptoms: </span><span className="text-slate-200">{Array.isArray(selectedCase.symptoms) ? selectedCase.symptoms.join(', ') : selectedCase.symptoms}</span></p>
                            <p><span className="text-slate-400">Severity: </span><span className="capitalize text-slate-200">{selectedCase.severity}</span></p>
                            <p><span className="text-slate-400">Since: </span><span className="text-slate-200">{selectedCase.sinceDays} day(s)</span></p>
                            <p><span className="text-slate-400">Priority Score: </span><span className="text-slate-200">{selectedCase.priorityScore}</span></p>
                            {selectedCase.emergency && <p className="text-red-400 font-bold flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> Emergency</p>}
                            {selectedCase.medicationsTaken?.length > 0 && <p><span className="text-slate-400">Prior Meds: </span><span className="text-slate-200">{selectedCase.medicationsTaken.join(', ')}</span></p>}
                        </div>

                        {/* AI Recommendations */}
                        {selectedCase.aiRecommendation?.medicines?.length > 0 && (
                            <div className="bg-teal-900/20 border border-teal-500/20 rounded-xl p-4 text-sm">
                                <p className="text-xs uppercase text-teal-400 font-bold tracking-widest mb-2 flex items-center gap-1.5"><Bot className="w-3.5 h-3.5" /> AI Suggestions</p>
                                <p><span className="text-slate-400">Suggested Meds: </span><span className="text-teal-100">{selectedCase.aiRecommendation.medicines.join(', ')}</span></p>
                                {selectedCase.aiRecommendation.reasons?.length > 0 && <p className="mt-1 text-slate-400 text-xs">{selectedCase.aiRecommendation.reasons.join(' ')}</p>}
                                <p className="mt-1 text-slate-500 text-xs">Confidence: {selectedCase.aiRecommendation.confidence}%</p>
                            </div>
                        )}

                        {/* Prescription Form */}
                        <form onSubmit={handleTreat} className="space-y-4">
                            <p className="text-xs uppercase text-slate-500 font-bold tracking-widest flex items-center gap-1.5"><Pill className="w-3.5 h-3.5 text-blue-400" /> Write Prescription</p>
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1">Notes for Patient</label>
                                <textarea
                                    value={prescription.notes}
                                    onChange={e => setPrescription(p => ({ ...p, notes: e.target.value }))}
                                    rows={2}
                                    placeholder="Clinical notes, advice..."
                                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-teal-500/50 transition-all resize-none"
                                />
                            </div>
                            <div className="space-y-2">
                                {prescription.medicines.map((med, i) => (
                                    <div key={i} className="grid grid-cols-3 gap-2">
                                        <input
                                            placeholder="Medicine name"
                                            value={med.name}
                                            onChange={e => updateMedicine(i, 'name', e.target.value)}
                                            className="bg-slate-800/50 border border-slate-700/50 rounded-lg py-2 px-2.5 text-xs focus:outline-none focus:border-teal-500/50 transition-all"
                                        />
                                        <input
                                            placeholder="Dosage"
                                            value={med.dosage}
                                            onChange={e => updateMedicine(i, 'dosage', e.target.value)}
                                            className="bg-slate-800/50 border border-slate-700/50 rounded-lg py-2 px-2.5 text-xs focus:outline-none focus:border-teal-500/50 transition-all"
                                        />
                                        <input
                                            placeholder="Duration"
                                            value={med.duration}
                                            onChange={e => updateMedicine(i, 'duration', e.target.value)}
                                            className="bg-slate-800/50 border border-slate-700/50 rounded-lg py-2 px-2.5 text-xs focus:outline-none focus:border-teal-500/50 transition-all"
                                        />
                                    </div>
                                ))}
                                <button type="button" onClick={addMedicine} className="text-xs text-teal-400 hover:text-teal-300 flex items-center gap-1 transition-colors">
                                    <Plus className="w-3.5 h-3.5" /> Add Medicine
                                </button>
                            </div>
                            {treatMsg && <div className="p-3 rounded-xl text-sm bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{treatMsg}</div>}
                            <button
                                type="submit"
                                disabled={treating}
                                className="w-full py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                            >
                                {treating ? 'Saving...' : 'Mark as Treated & Send Prescription'}
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// ─── Role Router ─────────────────────────────────────────────────────────────
const Cases = () => {
    let role = 'patient';
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.role) role = user.role.toLowerCase();
    } catch (e) { }

    if (role === 'doctor') return <DoctorCases />;
    return <PatientCases />;
};

export default Cases;
