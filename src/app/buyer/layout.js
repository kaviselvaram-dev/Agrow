"use client";

import DashboardLayout from '@/components/DashboardLayout';

export default function BuyerLayout({ children }) {
    return (
        <DashboardLayout role="Buyer">
            {children}
        </DashboardLayout>
    );
}
