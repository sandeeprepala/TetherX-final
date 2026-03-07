import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// All pages lazy-loaded → each becomes its own split chunk
const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Workflows = lazy(() => import('./pages/Workflows'));
const Cases = lazy(() => import('./pages/Cases'));
const Analytics = lazy(() => import('./pages/Analytics'));
const AIAssistant = lazy(() => import('./pages/AIAssistant'));

// Minimal full-screen loading splash for route suspense
const PageLoader = () => (
    <div className="min-h-screen flex items-center justify-center bg-navy-900">
        <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-4 border-teal-500/20 border-t-teal-400 rounded-full animate-spin" />
            <p className="text-sm text-slate-500">Loading...</p>
        </div>
    </div>
);

function App() {
    return (
        <Router>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* Protected Dashboard Routes */}
                    <Route element={<Layout />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/workflows" element={<Workflows />} />
                        <Route path="/cases" element={<Cases />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/ai-assistant" element={<AIAssistant />} />
                    </Route>
                </Routes>
            </Suspense>
        </Router>
    );
}

export default App;
