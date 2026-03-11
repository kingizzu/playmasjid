'use client';

import React, { useEffect } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { useSidebar } from '@/context/SidebarContext';
import { useRouter } from 'next/navigation';

export default function AuthenticatedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { isLoggedIn } = useAuth();
    const { isSidebarOpen } = useSidebar();
    const router = useRouter();

    useEffect(() => {
        if (!isLoggedIn) {
            const savedAuth = localStorage.getItem('playmasjid_auth');
            if (!savedAuth) {
                router.push('/login');
            }
        }
    }, [isLoggedIn, router]);

    if (!isLoggedIn && typeof window !== 'undefined' && !localStorage.getItem('playmasjid_auth')) {
        return null; // Prevent showing protected content while redirecting
    }

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div
                className="dashboard-main p-4"
                style={{
                    marginLeft: isSidebarOpen ? '260px' : '80px',
                    flex: 1,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    minHeight: '100vh',
                    backgroundColor: '#f5f2ef',
                    backgroundImage: "url('/assets/bg-pattern.svg')",
                    backgroundRepeat: 'repeat',
                    backgroundSize: '120px 120px',
                }}
            >
                {children}
            </div>
        </div>
    );
}
