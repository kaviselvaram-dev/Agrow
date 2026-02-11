"use client";

import DashboardLayout from '@/components/DashboardLayout';

export default function FarmerLayout({ children }) {
    return (
        <DashboardLayout role="Farmer">
            {children}
        </DashboardLayout>
    );
}
