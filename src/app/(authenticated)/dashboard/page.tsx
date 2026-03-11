'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
    const { user } = useAuth();

    const dashboardItems = [
        { title: 'Urus Infaq Saya', icon: 'fas fa-hand-holding-heart', link: '/my-infaq' },
        { title: 'Urus Waqf Saya', icon: 'fas fa-building', link: '/my-waqf' },
        { title: 'Urus Kuliah Saya', icon: 'fas fa-graduation-cap', link: '/my-kuliah' },
        { title: 'Urus Aktiviti', icon: 'fas fa-calendar-alt', link: '/activity' },
        { title: 'Pengurusan Jenazah', icon: 'fas fa-monument', link: '/pengurusan-jenazah' },
        { title: 'Bacaan Al-Quran', icon: 'fas fa-quran', link: '/quran' },
        { title: 'Pembilang Tasbih', icon: 'fas fa-dharmachakra', link: '/tasbih' },
        { title: 'Kalkulator Zakat', icon: 'fas fa-calculator', link: '/zakat' },
        { title: 'Koleksi Doa', icon: 'fas fa-hands', link: '/dua' },
    ];

    return (
        <div className="dashboard-page p-4">
            <h1 className="text-center fw-bold mb-2" style={{ color: '#9b111e' }}>Papan Pemuka</h1>
            <p className="text-center text-muted mb-4 small">Selamat kembali, <strong>{user?.username || 'Pengguna'}</strong></p>

            <div className="row g-4 justify-content-center" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                {dashboardItems.map((item, index) => (
                    <div key={index} className="col-md-4 col-sm-6 text-center">
                        <Link href={item.link} className="text-decoration-none">
                            <div className="dashboard-card p-4 rounded-3 shadow-sm hover-lift" style={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid #eee' }}>
                                <div className="icon-box mb-3 mx-auto d-flex align-items-center justify-content-center rounded-circle" style={{ width: '60px', height: '60px', backgroundColor: '#fdf1ed' }}>
                                    <i className={`${item.icon} h3 m-0`} style={{ color: '#9b111e' }}></i>
                                </div>
                                <h3 className="h6 fw-bold mb-3 text-dark">{item.title}</h3>
                                <button
                                    className="btn btn-sm fw-bold px-4"
                                    style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '8px' }}
                                >
                                    Lihat
                                </button>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            <style jsx>{`
                .dashboard-page { min-height: 100vh; }
                .hover-lift { transition: transform 0.25s ease, box-shadow 0.25s ease; }
                .hover-lift:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important; }
            `}</style>
        </div>
    );
}
