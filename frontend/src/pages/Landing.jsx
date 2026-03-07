import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, Play, Shield, Activity, Share2, Zap,
  Layers, Users, Database, CheckCircle, Clock, BarChart3, Menu
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Lazy-load Spline so WebGL errors are isolated and don't block render
const Spline = lazy(() => import('@splinetool/react-spline'));

// Error boundary to catch WebGL crashes from Spline
class SplineErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden text-slate-100 font-sans bg-navy-900 selection:bg-teal-500/30">

      {/* Background ambient light — absolute so no fixed-position repaint on scroll */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[100vw] h-[600px] bg-teal-500/5 blur-[100px] rounded-full pointer-events-none -z-20" />
      <div className="absolute top-2/3 right-0 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none -z-20" />

      {/* Navigation */}
      <nav className="fixed w-full z-50 glass-card rounded-none border-x-0 border-t-0 border-slate-800/60 transition-all backdrop-blur-xl bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center p-[1px]">
              <div className="w-full h-full bg-navy-900 rounded-[7px] flex items-center justify-center">
                <Activity className="w-4 h-4 text-teal-400" />
              </div>
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">MedFlow <span className="text-teal-400">AI</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors duration-200">Features</a>
            <a href="#workflow" className="hover:text-white transition-colors duration-200">Workflow</a>
            <a href="#benefits" className="hover:text-white transition-colors duration-200">Benefits</a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="hidden md:inline-flex text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link to="/signup" className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-full bg-gradient-to-r from-teal-500 to-blue-600 text-white hover:opacity-90 transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)]">
              Request Demo
            </Link>
            <button className="md:hidden text-slate-300">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      <main className="relative flex flex-col items-center">

        {/* 1. HERO SECTION */}
        <section className="relative pt-32 lg:pt-0 max-w-7xl mx-auto px-6 min-h-screen flex flex-col lg:flex-row items-center w-full">
          <motion.div
            className="w-full lg:w-1/2 z-10 flex flex-col justify-center lg:pr-12 pt-16 lg:pt-0"
            initial="hidden" animate="visible" variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-300 text-xs font-semibold mb-6 w-fit backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              Introducing MedFlow Copilot 2.0
            </motion.div>

            <motion.h1 variants={fadeIn} className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              AI-Powered <br />
              Hospital <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">Workflow</span> &<br />
              Operations Platform
            </motion.h1>

            <motion.p variants={fadeIn} className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed font-light">
              Securely manage hospital workflows, automate inter-department coordination, assist medical staff with AI, and gain real-time operational insights.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/signup" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-full bg-slate-100 text-slate-900 hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)] group">
                Request Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#features" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium rounded-full glass-button text-white group">
                <div className="w-6 h-6 rounded-full bg-slate-700/50 flex items-center justify-center group-hover:bg-slate-600 transition-colors">
                  <Play className="w-3 h-3 text-teal-400 ml-0.5" />
                </div>
                Explore Platform
              </a>
            </motion.div>
          </motion.div>

          {/* Spline 3D Model */}
          <motion.div
            className="w-full lg:w-1/2 h-[500px] lg:h-screen absolute lg:relative right-0 bottom-0 top-[20%] lg:top-0 -z-10 lg:z-0 opacity-50 lg:opacity-100"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.5 }}
          >
            <div className="w-full h-full relative xl:scale-110 lg:translate-x-[10%] xl:translate-x-[15%]">
              <SplineErrorBoundary fallback={
                /* CSS fallback if WebGL unavailable */
                <div className="w-full h-full flex items-center justify-center">
                  <div className="relative w-72 h-72">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-teal-500/30 to-blue-600/30 blur-2xl animate-pulse" />
                    <div className="absolute inset-8 rounded-full border border-teal-500/20 animate-spin" style={{ animationDuration: '8s' }} />
                    <div className="absolute inset-16 rounded-full border border-blue-500/20 animate-spin" style={{ animationDuration: '5s', animationDirection: 'reverse' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Activity className="w-16 h-16 text-teal-400/60" />
                    </div>
                  </div>
                </div>
              }>
                <Suspense fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-teal-500/20 border-t-teal-400 rounded-full animate-spin" />
                  </div>
                }>
                  <Spline scene="https://prod.spline.design/5aOq2B-JW16VbGYg/scene.splinecode" />
                </Suspense>
              </SplineErrorBoundary>
              <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-transparent to-transparent pointer-events-none lg:block hidden"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent pointer-events-none lg:block hidden"></div>
            </div>
          </motion.div>
        </section>

        {/* 2. TRUST / SOCIAL PROOF */}
        <section className="w-full py-16 border-y border-slate-800/60 bg-navy-800/30">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm text-slate-400 uppercase tracking-widest font-medium mb-10">Trusted by modern healthcare institutions</p>
            <div className="flex flex-wrap justify-center items-center gap-12 sm:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {['Memorial Health', 'Trinity Care', 'Mayo Clinic', 'Kaiser Permanente', 'Cleveland Clinic'].map((brand, i) => (
                <div key={i} className="text-xl font-bold font-serif whitespace-nowrap text-slate-300">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. PLATFORM FEATURES SECTION */}
        <section id="features" className="w-full py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold mb-6">Powerful features for modern hospitals</h2>
              <p className="text-slate-400 text-lg">Everything you need to run your healthcare facility efficiently, securely, and seamlessly.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureCard
                icon={<Shield className="w-6 h-6 text-teal-400" />}
                title="Secure Auth & Access"
                desc="Enterprise-grade authentication with role-based permissions to protect sensitive healthcare data."
              />
              <FeatureCard
                icon={<Share2 className="w-6 h-6 text-blue-400" />}
                title="Workflow Automation"
                desc="Automate patient case routing across departments and eliminate manual coordination delays."
              />
              <FeatureCard
                icon={<BarChart3 className="w-6 h-6 text-emerald-400" />}
                title="Analytics Dashboard"
                desc="Real-time insights into hospital operations, department workloads, and case resolution performance."
              />
              <FeatureCard
                icon={<Zap className="w-6 h-6 text-indigo-400" />}
                title="AI Response Suggestions"
                desc="AI-powered assistance that drafts responses and summaries to help medical staff respond faster."
              />
            </div>
          </div>
        </section>

        {/* 4. WORKFLOW VISUAL SECTION */}
        <section id="workflow" className="w-full py-24 bg-gradient-to-b from-transparent to-slate-900/40 border-y border-slate-800/60 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Seamless Case Progression</h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">Watch how a single case flows through multiple departments with complete visibility.</p>
            </div>

            <div className="relative py-12">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-800 -translate-y-1/2">
                <motion.div
                  className="h-full bg-gradient-to-r from-teal-500 to-blue-500"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  viewport={{ once: true, margin: "-100px" }}
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
                <WorkflowStep icon={<Users />} title="Patient Case Created" delay={0.2} />
                <WorkflowStep icon={<Share2 />} title="Routed to Dept" delay={0.4} />
                <WorkflowStep icon={<Clock />} title="Doctor Review" delay={0.6} />
                <WorkflowStep icon={<Zap />} title="AI Suggestion" delay={0.8} />
                <WorkflowStep icon={<CheckCircle />} title="Case Resolution" delay={1.0} />
                <WorkflowStep icon={<BarChart3 />} title="Analytics Updated" delay={1.2} />
              </div>
            </div>
          </div>
        </section>

        {/* 5. PLATFORM DASHBOARD PREVIEW */}
        <section className="w-full py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <motion.div
                className="w-full lg:w-1/3"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl font-bold mb-6">Command Center for Healthcare</h2>
                <div className="space-y-6">
                  <div className="glass-card p-5 border-l-4 border-l-teal-500">
                    <h4 className="font-semibold text-white">Workflow Management</h4>
                    <p className="text-sm text-slate-400 mt-2">Drag and drop patient cases between specialized units.</p>
                  </div>
                  <div className="glass-card p-5 opacity-60 hover:opacity-100 transition-opacity">
                    <h4 className="font-semibold text-white">Analytics Dashboard</h4>
                    <p className="text-sm text-slate-400 mt-2">Monitor wait times, bed capacity, and staff efficiency real-time.</p>
                  </div>
                  <div className="glass-card p-5 opacity-60 hover:opacity-100 transition-opacity">
                    <h4 className="font-semibold text-white">Case Management</h4>
                    <p className="text-sm text-slate-400 mt-2">Comprehensive electronic health record integration.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="w-full lg:w-2/3 relative h-[400px] md:h-[600px]"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                {/* Mockup UI Elements using floating cards */}
                <div className="absolute inset-0 bg-slate-900 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden pointer-events-none">
                  {/* Fake UI Header */}
                  <div className="h-14 border-b border-slate-800 bg-slate-900/50 flex items-center px-6 gap-4">
                    <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-500" /><div className="w-3 h-3 rounded-full bg-green-500" /></div>
                    <div className="h-6 w-64 bg-slate-800 rounded-md ml-4" />
                  </div>
                  {/* Fake UI Body */}
                  <div className="p-6 flex gap-6 h-full">
                    {/* Sidebar */}
                    <div className="w-48 hidden md:flex flex-col gap-3">
                      <div className="h-8 bg-slate-800/80 rounded-md w-full" />
                      <div className="h-8 bg-slate-800/40 rounded-md w-3/4" />
                      <div className="h-8 bg-slate-800/40 rounded-md w-5/6" />
                      <div className="h-8 bg-slate-800/40 rounded-md w-full mt-auto mb-16" />
                    </div>
                    {/* Main Content Area */}
                    <div className="flex-1 flex flex-col gap-6">
                      <div className="flex gap-4">
                        <div className="h-32 flex-1 glass-card bg-teal-900/20 border-teal-500/20 rounded-xl" />
                        <div className="h-32 flex-1 glass-card bg-blue-900/20 border-blue-500/20 rounded-xl" />
                        <div className="h-32 flex-1 glass-card bg-indigo-900/20 border-indigo-500/20 rounded-xl" />
                      </div>
                      <div className="flex-1 glass-card rounded-xl p-4 flex flex-col gap-4">
                        <div className="h-6 bg-slate-800 rounded w-1/4" />
                        <div className="h-full bg-slate-800/30 rounded-lg flex flex-col overflow-hidden">
                          <div className="h-12 border-b border-slate-700/50 flex items-center px-4 gap-4">
                            <div className="h-4 bg-slate-700 rounded w-1/6" />
                            <div className="h-4 bg-slate-700 rounded w-1/3" />
                            <div className="h-4 bg-slate-700 rounded w-1/4" />
                          </div>
                          <div className="flex-1 p-4 space-y-3">
                            {[1, 2, 3, 4].map(i => (
                              <div key={i} className="h-10 bg-slate-800/60 rounded flex items-center px-4 gap-4">
                                <div className="h-3 bg-slate-700 rounded w-1/6" />
                                <div className="h-3 bg-slate-700 rounded w-1/3" />
                                <div className="h-3 glass-card bg-teal-500/20 border-teal-500/30 rounded-full w-16 ml-auto" />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements — pure CSS animations (compositor-only, no JS frames) */}
                <div
                  className="absolute -right-8 top-1/4 glass-card p-4 hidden lg:flex items-center gap-4 bg-navy-900/80"
                  style={{ animation: 'floatUp 4s ease-in-out infinite' }}
                >
                  <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Case #4092 Resolved</p>
                    <p className="text-xs text-slate-400">AI Summary Generated</p>
                  </div>
                </div>

                <div
                  className="absolute -left-8 bottom-1/4 glass-card p-4 hidden lg:flex flex-col gap-2 bg-navy-900/80 w-64"
                  style={{ animation: 'floatDown 5s ease-in-out infinite' }}
                >
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-400 w-[85%]" />
                  </div>
                  <p className="text-xs font-semibold flex justify-between"><span>ICU Capacity</span> <span className="text-teal-400">85%</span></p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 6. BENEFITS SECTION */}
        <section id="benefits" className="w-full py-24 bg-slate-900/40 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Why Hospitals Choose MedFlow</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mb-6">
                  <Clock className="w-8 h-8 text-teal-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Faster Case Resolution</h3>
                <p className="text-slate-400 leading-relaxed">Reduce delays between departments with automated routing and proactive notifications.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Improved Staff Productivity</h3>
                <p className="text-slate-400 leading-relaxed">Automate repetitive documentation and coordination tasks with intelligent AI assistance.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                  <Database className="w-8 h-8 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Operational Transparency</h3>
                <p className="text-slate-400 leading-relaxed">Track performance across the entire hospital system with real-time analytics and reporting.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CALL TO ACTION SECTION */}
        <section className="w-full py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/40 to-navy-900/80 -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[300px] bg-teal-500/20 blur-[100px] rounded-full pointer-events-none -z-10" />

          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">Transform Hospital Operations with AI</h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto font-light">Join modern healthcare institutions that process thousands of cases seamlessly every day.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 text-sm font-semibold rounded-full bg-white text-navy-900 hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)]">
                Start Free Trial
              </button>
              <button className="w-full sm:w-auto px-8 py-4 text-sm font-semibold rounded-full glass-button text-white hover:bg-slate-800/80">
                Book a Demo
              </button>
            </div>
          </div>
        </section>

        {/* 8. FOOTER */}
        <footer className="w-full border-t border-slate-800/60 bg-navy-900 pt-16 pb-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-16">
              <div className="col-span-2 lg:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
                    <Activity className="w-4 h-4 text-teal-400" />
                  </div>
                  <span className="font-bold text-xl tracking-tight">MedFlow <span className="text-teal-400">AI</span></span>
                </div>
                <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
                  The intelligent operating system for modern healthcare facilities.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Product</h4>
                <ul className="space-y-3 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Integrations</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Changelog</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
                <ul className="space-y-3 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-teal-400 transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Contact</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Security</h4>
                <ul className="space-y-3 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-teal-400 transition-colors">HIPAA Compliance</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Data Privacy</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Security Center</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Legal</h4>
                <ul className="space-y-3 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-teal-400 transition-colors">Cookie Policy</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
              <p>&copy; {new Date().getFullYear()} MedFlow AI Technologies, Inc. All rights reserved.</p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-white transition-colors">GitHub</a>
              </div>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass-card p-8 flex flex-col gap-4 group hover:bg-slate-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-500/10 cursor-default">
      <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center border border-slate-700/50 group-hover:scale-110 transition-transform duration-300 group-hover:border-teal-500/30">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-slate-200">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed font-light">{desc}</p>
    </div>
  );
}

function WorkflowStep({ icon, title, delay }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-3 relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="w-14 h-14 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center relative z-10 shadow-lg group hover:border-teal-400 transition-colors duration-300">
        <div className="text-slate-300 group-hover:text-teal-400 transition-colors duration-300 w-6 h-6 flex items-center justify-center">
          {icon}
        </div>
      </div>
      <p className="text-xs font-medium text-slate-300 text-center uppercase tracking-wide px-2">{title}</p>
    </motion.div>
  );
}

export default App;
