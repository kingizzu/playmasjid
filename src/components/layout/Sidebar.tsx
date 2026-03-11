'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSidebar } from '@/context/SidebarContext';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
    const pathname = usePathname();
    const { isSidebarOpen, toggleSidebar } = useSidebar();
    const { logout } = useAuth();
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

    const toggleSubmenu = (name: string) => {
        setOpenSubmenu(openSubmenu === name ? null : name);
    };

    const isActive = (path: string) => pathname === path;

    return (
        <aside
            className={`sidebar ${isSidebarOpen ? 'opened' : 'closed'}`}
            style={{
                width: isSidebarOpen ? '260px' : '80px',
                backgroundColor: '#fdf1ed',
                minHeight: '100vh',
                boxShadow: '2px 0 10px rgba(0,0,0,0.05)',
                overflowX: 'hidden',
                position: 'fixed',
                top: '65px',
                left: 0,
                zIndex: 100,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
        >
            <div
                className={`sidebar-header text-center border-bottom ${isSidebarOpen ? 'p-4' : 'py-4 px-2'}`}
                onClick={toggleSidebar}
                style={{
                    borderColor: 'rgba(0,0,0,0.05) !important',
                    transition: 'all 0.3s',
                    cursor: 'pointer'
                }}
            >
                <div className="text-decoration-none d-block">
                    <img src="/assets/logo.svg" alt="PlayMasjid Logo" className="img-fluid" style={{ maxHeight: isSidebarOpen ? '50px' : '40px', filter: 'brightness(1) contrast(1.2)', marginBottom: isSidebarOpen ? '10px' : '0' }} />
                    {isSidebarOpen && <div className="fw-bold fs-5" style={{ color: '#9b111e', whiteSpace: 'nowrap' }}>PlayMasjid</div>}
                </div>
            </div>

            <nav className={`sidebar-nav ${isSidebarOpen ? 'p-2' : 'p-1'}`}>
                <div className="nav-group mb-3">
                    <Link
                        href="/dashboard"
                        className={`nav-link d-flex align-items-center ${isSidebarOpen ? 'p-3' : 'p-3 justify-content-center'} rounded-3 mb-1 text-decoration-none ${isActive('/dashboard') ? 'text-white shadow-sm' : 'text-dark hover-bg'}`}
                        style={isActive('/dashboard') ? { backgroundColor: '#9b111e' } : {}}
                    >
                        <i className={`fas fa-th-large ${isSidebarOpen ? 'me-3' : ''}`} style={{ width: '20px', fontSize: '1.2rem' }}></i>
                        {isSidebarOpen && <span style={{ whiteSpace: 'nowrap' }}>Dashboard</span>}
                    </Link>
                </div>


                <div className="nav-group mb-1">
                    <Link
                        href="/my-kuliah"
                        className={`nav-link d-flex align-items-center ${isSidebarOpen ? 'p-3' : 'p-3 justify-content-center'} rounded-3 mb-1 text-decoration-none ${isActive('/my-kuliah') ? 'text-white shadow-sm' : 'text-dark hover-bg'}`}
                        style={isActive('/my-kuliah') ? { backgroundColor: '#9b111e' } : {}}
                    >
                        <i className={`fas fa-graduation-cap ${isSidebarOpen ? 'me-3' : ''}`} style={{ width: '20px', fontSize: '1.2rem' }}></i>
                        {isSidebarOpen && <span style={{ whiteSpace: 'nowrap' }}>My Kuliah</span>}
                    </Link>
                </div>

                <div className="nav-group mb-1">
                    <Link
                        href="/activity"
                        className={`nav-link d-flex align-items-center ${isSidebarOpen ? 'p-3' : 'p-3 justify-content-center'} rounded-3 mb-1 text-decoration-none ${isActive('/activity') ? 'text-white shadow-sm' : 'text-dark hover-bg'}`}
                        style={isActive('/activity') ? { backgroundColor: '#9b111e' } : {}}
                    >
                        <i className={`fas fa-calendar-alt ${isSidebarOpen ? 'me-3' : ''}`} style={{ width: '20px', fontSize: '1.2rem' }}></i>
                        {isSidebarOpen && <span style={{ whiteSpace: 'nowrap' }}>Activity</span>}
                    </Link>
                </div>



                <div className="nav-group mt-4 pt-3 border-top" style={{ borderColor: 'rgba(0,0,0,0.05) !important' }}>
                    <button
                        onClick={logout}
                        className={`nav-link w-100 d-flex align-items-center ${isSidebarOpen ? 'p-3' : 'p-3 justify-content-center'} rounded-3 text-danger border-0 bg-transparent hover-bg-danger`}
                    >
                        <i className={`fas fa-sign-out-alt ${isSidebarOpen ? 'me-3' : ''}`} style={{ width: '20px', fontSize: '1.2rem' }}></i>
                        {isSidebarOpen && <span className="fw-bold" style={{ whiteSpace: 'nowrap' }}>Log Keluar</span>}
                    </button>
                </div>
            </nav>

            <style jsx>{`
        .hover-bg:hover {
          background-color: rgba(0,0,0,0.03) !important;
        }
        .hover-text:hover {
          color: #9b111e !important;
          padding-left: 12px !important;
          background-color: transparent !important;
        }
        .hover-bg-danger:hover {
          background-color: rgba(220, 53, 69, 0.08) !important;
        }
        .sidebar {
          transition: all 0.3s ease;
        }
      `}</style>
        </aside >
    );
}
