'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const activities = [
    {
        id: 1,
        title: 'Gatih Basikal Bagi Bantuan',
        date: '5 Oktober 2025',
        time: '8:00 Pagi',
        location: 'Mukim Masjid Jamek Muhammadi Kota Bharu',
        description: 'RM10 ribu untuk 100 orang anak yatim. Program berbasikal dari rumah ke rumah untuk menyampaikan bantuan kepada anak-anak yatim di bawah Mukim Masjid Jamek Muhammadi Kota Bharu.',
        image: '/assets/mosque-activities/gatih-basikal-bantuan.png',
        status: 'Akan Datang',
        statusColor: '#1a6b3c',
    },
    {
        id: 2,
        title: "Solat Istisqa' (Solat Sunat Memohon Hujan)",
        date: '29 April 2024',
        time: '8:00 Pagi',
        location: 'Masjid Muhammadi Kota Bharu',
        description: 'Solat sunat memohon hujan yang dianjurkan oleh pihak pengurusan masjid bagi menghadapi musim kemarau yang panjang.',
        image: '/assets/mosque-activities/solat-istisqa.png',
        status: 'Selesai',
        statusColor: '#555',
    },
    {
        id: 3,
        title: 'Sarapan Bersama Komuniti',
        date: '16 Mei 2025',
        time: 'Selepas Subuh',
        location: 'Masjid Muhammadi Kota Bharu',
        description: 'Program ramah mesra bersama kariah masjid. Sarapan pagi percuma untuk semua jemaah selepas solat subuh.',
        image: '/assets/mosque-activities/sarapan-bersama.jpg',
        status: 'Akan Datang',
        statusColor: '#1a6b3c',
    },
    {
        id: 4,
        title: "Solat Hajat & Bacaan Yasin",
        date: 'Setiap Malam Jumaat',
        time: 'Selepas Maghrib',
        location: 'Masjid Jamek Muhammadi Kota Bharu',
        description: 'Program mingguan setiap malam Jumaat. Bacaan Yasin berjemaah dan solat hajat bagi seluruh jemaah masjid.',
        image: '/assets/mosque-activities/solat-hajat-pembukaan.png',
        status: 'Berterusan',
        statusColor: '#9b111e',
    },
    {
        id: 5,
        title: 'Kuliah Maghrib Perdana',
        date: '26 April 2025',
        time: '7:50 Malam',
        location: 'Masjid Jamek Muhammadi, Kota Bharu',
        description: 'Kuliah Maghrib perdana bagi siri kuliah ilmu yang akan diadakan secara berkala di Masjid Jamek Muhammadi.',
        image: '/assets/mosque-activities/kuliah-maghrib-new.jpg',
        status: 'Akan Datang',
        statusColor: '#1a6b3c',
    },
];

const cardColors = ['#9b111e', '#1a6b3c', '#2c3e50', '#7d4f2a', '#4a235a'];

export default function ActivityPage() {
    const router = useRouter();
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
    const [activityList, setActivityList] = useState(activities);

    const handleEdit = (id: number) => {
        router.push(`/activity/edit/${id}`);
    };

    const handleDeleteConfirm = (id: number) => {
        setDeleteConfirm(id);
    };

    const handleDeleteExecute = (id: number) => {
        setActivityList(prev => prev.filter(a => a.id !== id));
        setDeleteConfirm(null);
    };

    const handleAdd = () => {
        router.push('/activity/new');
    };

    return (
        <div className="activity-page p-4">
            {/* Back Button */}
            <div className="mb-3 mx-auto" style={{ maxWidth: '900px' }}>
                <button
                    onClick={() => router.back()}
                    className="d-flex align-items-center gap-2 border-0 bg-transparent fw-semibold"
                    style={{ color: '#9b111e', cursor: 'pointer', fontSize: '0.9rem' }}
                >
                    <i className="fas fa-arrow-left" /> Kembali
                </button>
            </div>

            <h1 className="page-title text-center mb-4">Aktiviti Masjid</h1>

            <div className="activity-container mx-auto" style={{ maxWidth: '900px' }}>

                {/* Delete Confirmation Modal */}
                {deleteConfirm !== null && (
                    <div className="modal-overlay position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999 }}>
                        <div className="modal-box bg-white rounded-4 p-4 shadow-lg text-center" style={{ maxWidth: '380px', width: '90%' }}>
                            <i className="fas fa-exclamation-triangle fa-2x mb-3 text-danger"></i>
                            <h5 className="fw-bold mb-2">Padam Aktiviti?</h5>
                            <p className="text-muted small mb-4">Adakah anda pasti mahu memadamkan aktiviti ini? Tindakan ini tidak boleh dibatalkan.</p>
                            <div className="d-flex gap-3 justify-content-center">
                                <button
                                    onClick={() => handleDeleteExecute(deleteConfirm)}
                                    className="btn fw-bold px-4"
                                    style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '8px' }}
                                >
                                    <i className="fas fa-trash-alt me-2"></i>Ya, Padam
                                </button>
                                <button
                                    onClick={() => setDeleteConfirm(null)}
                                    className="btn fw-bold px-4"
                                    style={{ backgroundColor: '#e0e0e0', color: '#444', border: 'none', borderRadius: '8px' }}
                                >
                                    Batal
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Activity Cards Grid */}
                <div className="p-4 rounded-4 shadow-sm mb-4" style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                        <h3 className="fw-bold mb-0" style={{ color: '#9b111e' }}>
                            <i className="fas fa-calendar-alt me-2"></i> Senarai Aktiviti
                        </h3>
                        <div className="d-flex align-items-center gap-2">
                            <span className="badge rounded-pill" style={{ backgroundColor: '#9b111e' }}>
                                {activityList.length} Aktiviti
                            </span>
                            <button
                                onClick={handleAdd}
                                className="btn fw-bold d-flex align-items-center gap-2"
                                style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '8px', fontSize: '0.82rem', padding: '6px 14px' }}
                            >
                                <i className="fas fa-plus" /> Tambah Aktiviti Baru
                            </button>
                        </div>
                    </div>

                    <div className="row g-4">
                        {activityList.map((activity, index) => (
                            <div key={activity.id} className="col-md-6">
                                <div className="activity-card rounded-3 overflow-hidden shadow-sm h-100" style={{ backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.06)' }}>

                                    {/* Image / Color Banner */}
                                    <div
                                        className="card-banner position-relative"
                                        style={{ height: '140px', backgroundColor: cardColors[index % cardColors.length], overflow: 'hidden' }}
                                    >
                                        <img
                                            src={activity.image}
                                            alt={activity.title}
                                            className="w-100 h-100"
                                            style={{ objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                        />
                                        {/* Gradient overlay */}
                                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%', background: 'linear-gradient(transparent, rgba(0,0,0,0.55))' }}></div>
                                        {/* Icon fallback */}
                                        <div className="d-flex align-items-center justify-content-center h-100" style={{ position: 'relative', zIndex: 1 }}>
                                            <i className="fas fa-mosque fa-2x text-white opacity-40"></i>
                                        </div>
                                        {/* Status badge */}
                                        <span
                                            className="position-absolute top-0 start-0 m-2 badge"
                                            style={{ backgroundColor: activity.statusColor, fontSize: '0.7rem' }}
                                        >
                                            {activity.status}
                                        </span>
                                    </div>

                                    {/* Card Body */}
                                    <div className="p-3">
                                        <h6 className="fw-bold mb-2" style={{ fontSize: '0.88rem', color: '#1a1a1a', lineHeight: '1.3' }}>
                                            {activity.title}
                                        </h6>

                                        <div className="d-flex flex-column gap-1 mb-2">
                                            <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                                                <i className="fas fa-calendar me-1 opacity-60" style={{ color: '#9b111e' }}></i>
                                                {activity.date}
                                            </span>
                                            <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                                                <i className="fas fa-clock me-1 opacity-60" style={{ color: '#9b111e' }}></i>
                                                {activity.time}
                                            </span>
                                            <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                                                <i className="fas fa-map-marker-alt me-1 opacity-60" style={{ color: '#9b111e' }}></i>
                                                {activity.location}
                                            </span>
                                        </div>

                                        <p className="text-muted mb-3" style={{ fontSize: '0.75rem', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                            {activity.description}
                                        </p>

                                        {/* Action Buttons */}
                                        <div className="d-flex gap-2">
                                            <button
                                                onClick={() => handleEdit(activity.id)}
                                                className="btn btn-sm flex-fill fw-bold"
                                                style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '6px', fontSize: '0.78rem' }}
                                            >
                                                <i className="fas fa-edit me-1"></i> Sunting
                                            </button>
                                            <button
                                                onClick={() => handleDeleteConfirm(activity.id)}
                                                className="btn btn-sm fw-bold px-3"
                                                style={{ backgroundColor: '#f8d7da', color: '#9b111e', border: 'none', borderRadius: '6px', fontSize: '0.78rem' }}
                                            >
                                                <i className="fas fa-trash-alt"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {activityList.length === 0 && (
                        <div className="text-center py-5 text-muted">
                            <i className="fas fa-calendar-times fa-3x mb-3 opacity-30"></i>
                            <p>Tiada aktiviti dijumpai.</p>
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
                .activity-page { min-height: 100vh; }
                .page-title { color: #9b111e; font-weight: 700; }
                .activity-card { transition: transform 0.2s, box-shadow 0.2s; }
                .activity-card:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,0.1) !important; }
            `}</style>
        </div>
    );
}
