'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

const waqfCategories = [
    {
        id: 1,
        name: 'Quranic Waqf',
        icon: 'fas fa-quran',
        description: 'Support Quran education and distribution'
    },
    {
        id: 2,
        name: 'Infrastructure Waqf',
        icon: 'fas fa-building',
        description: 'Contribute to mosque and community building projects'
    },
    {
        id: 3,
        name: 'Social Welfare Waqf',
        icon: 'fas fa-hands-helping',
        description: 'Help provide for those in need in our community'
    },
    {
        id: 4,
        name: 'Books Islamic Waqf',
        icon: 'fas fa-book',
        description: 'Support Islamic literature and libraries'
    }
];

export default function MyWaqfPage() {
    const router = useRouter();
    return (
        <div className="waqf-page p-4">
            <div className="mb-3 mx-auto" style={{ maxWidth: '800px' }}>
                <button
                    onClick={() => router.back()}
                    className="d-flex align-items-center gap-2 border-0 bg-transparent fw-semibold hover-opacity"
                    style={{ color: '#9b111e', cursor: 'pointer', fontSize: '0.9rem' }}
                >
                    <i className="fas fa-arrow-left" /> Kembali
                </button>
            </div>
            <h1 className="page-title text-center mb-4">Manage My Waqf</h1>

            <div className="waqf-container mx-auto p-5 rounded shadow-sm" style={{ backgroundColor: 'rgba(245, 245, 245, 0.92)', maxWidth: '800px' }}>
                <div className="row g-4 w-100">
                    {waqfCategories.map(category => (
                        <div key={category.id} className="col-md-6 text-center">
                            <div className="waqf-card-content p-4 rounded-3 shadow-sm mb-3 d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: 'rgba(155, 17, 30, 0.1)', height: '140px' }}>
                                <div className="waqf-icon mb-2">
                                    <i className={`${category.icon} h1`} style={{ color: '#9b111e' }}></i>
                                </div>
                                <div className="waqf-name fw-bold">{category.name}</div>
                            </div>
                            <button className="btn btn-warning text-white fw-bold px-4" style={{ backgroundColor: '#F2A93B' }}>Edit</button>
                        </div>
                    ))}
                </div>

                <div className="waqf-actions mt-5 text-center">
                    <button className="btn btn-warning text-white fw-bold px-5 py-2" style={{ backgroundColor: '#9b111e', border: 'none' }}>Update</button>
                </div>
            </div>

            <style jsx>{`
        .waqf-page {
          min-height: 100vh;
        }
      `}</style>
        </div>
    );
}
