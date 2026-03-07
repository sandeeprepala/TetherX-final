import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
    return (
        <div className="flex h-screen bg-navy-900 text-slate-100 overflow-hidden font-sans">
            <Sidebar />
            <div className="flex-1 flex flex-col relative overflow-hidden bg-navy-900">
                {/* Background ambient lighting for dashboard */}
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-teal-500/10 blur-[150px] rounded-full pointer-events-none z-0" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none z-0" />

                <main className="flex-1 overflow-y-auto p-8  z-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
