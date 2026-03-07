import React from 'react';
import AdminDashboard from './dashboards/AdminDashboard';
import DoctorDashboard from './dashboards/DoctorDashboard';
import StaffDashboard from './dashboards/StaffDashboard';
import PatientDashboard from './dashboards/PatientDashboard';

const Dashboard = () => {
    let role = 'patient';

    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.role) {
            role = user.role.toLowerCase();
        }
    } catch (err) {
        console.error("Could not parse user details", err);
    }

    if (role === 'admin') return <AdminDashboard />;
    if (role === 'doctor') return <DoctorDashboard />;
    if (role === 'patient') return <PatientDashboard />;

    // For anything else (like 'lab', 'billing', 'pharmacy', 'staff') render Staff
    return <StaffDashboard />;
};

export default Dashboard;

