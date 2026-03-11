'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const kuliahFeature = {
    id: 0,
    title: 'KULIAH DHUHA',
    subtitle: 'CINTA SUNNAH RASULULLAH',
    date: '31 OKTOBER 2024',
    image: '/assets/kuliah/kuliah-dhuha.jpg',
    ustaz: 'Ustaz Azhar Idrus',
    location: 'Masjid Muhammadi',
    time: '10:00 AM - 12:00 PM',
    videoLink: 'https://youtu.be/ZY-5983G3rM?si=h8YCabvBjYBe2iIW',
};

const kuliahList = [
    {
        id: 1,
        name: 'KULIAH MAGHRIB',
        subtitle: 'Tarbiyah Harian',
        image: '/assets/kuliah/kuliah-maghrib-nafsu.jpg',
        ustaz: 'Al Fadhil Ustaz Latfi bin Awang Man',
        schedule: 'Setiap Isnin, Selepas Solat Maghrib',
        location: 'Masjid Muhammadi',
        description: 'Kuliah maghrib mingguan tentang tarbiyah dan penyucian nafsu.',
        videoLink: 'https://youtu.be/ZY-5983G3rM?si=h8YCabvBjYBe2iIW',
        category: 'KELAS TAFAQQUH',
    },
    {
        id: 2,
        name: 'PENGAJIAN KITAB HIKAM',
        subtitle: 'Ilmu & Hikmah',
        image: '/assets/kuliah/kuliah-subuh.jpg',
        ustaz: 'Tuan Guru Baba Haji Abdul Rahman bin Omar',
        schedule: 'Setiap Rabu, Selepas Solat Maghrib',
        location: 'Masjid Muhammadi',
        description: 'Pengajian mendalam Kitab Al-Hikam oleh Ibnu Ata\'illah.',
        videoLink: 'https://youtu.be/o371zc4y9ZE?si=7Qpvk1Wj21Ym5gt-',
        category: 'KULIAH SUBUH',
    },
    {
        id: 3,
        name: 'KULIAH MAGHRIB: KENAL DIRI',
        subtitle: 'Kenali Diri Sendiri',
        image: '/assets/kuliah/kuliah-kenal-diri.jpg',
        ustaz: 'Al Fadhil Ustaz Hairul Azizi bin Mokhtar',
        schedule: 'Setiap Jumaat, Selepas Solat Maghrib',
        location: 'Masjid Muhammadi',
        description: 'Siri kuliah tentang mengenal diri dan hakikat manusia.',
        videoLink: 'https://youtu.be/4mPDd9FmQX8?si=eRi5AqiDKmHU8kKS',
        category: 'KULIAH MAGHRIB',
    },
    {
        id: 4,
        name: 'KULIAH MAGHRIB: KASIH SAYANG ALLAH',
        subtitle: 'Rahmat & Kasih Sayang',
        image: '/assets/kuliah/kuliah-kasih-sayang.jpg',
        ustaz: 'Al Fadhil Ustaz Muhammad Azul',
        schedule: 'Setiap Sabtu, Selepas Solat Maghrib',
        location: 'Masjid Muhammadi',
        description: 'Kuliah tentang keluasan kasih sayang Allah kepada hambanya.',
        videoLink: 'https://youtu.be/KiCopB9c-rM?si=n_a8-uVtRrrHJaBZ',
        category: 'KULIAH MAGHRIB',
    },
    {
        id: 5,
        name: 'KULIAH MAGHRIB: KEMATIAN',
        subtitle: 'Peringatan Akhirat',
        image: '/assets/kuliah/kuliah-kematian.jpg',
        ustaz: 'Penceramah Bebas',
        schedule: 'Khamis, 7:30 Malam',
        location: 'Masjid Muhammadi',
        description: 'Kuliah peringatan tentang kematian dan persediaan menghadapinya.',
        videoLink: 'https://youtu.be/lrmy_PpEj58?si=fo-DX8t-9VCpKovw',
        category: 'KULIAH MAGHRIB',
    },
];

// Fallback image colors for each card when images are missing
const cardColors = ['#9b111e', '#2c3e50', '#1a6b3c', '#7d4f2a', '#4a235a'];

export default function MyKuliahPage() {
    const router = useRouter();

    const handleLink = (url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    const handleEdit = (id: number) => {
        router.push(`/my-kuliah/edit/${id}`);
    };

    const handleAdd = () => {
        router.push('/my-kuliah/new');
    };

    return (
        <div className="kuliah-page p-4">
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

            <h1 className="page-title text-center mb-4">My Kuliah</h1>

            <div className="kuliah-container mx-auto" style={{ maxWidth: '900px' }}>

                {/* Featured Kuliah */}
                <div className="featured-section mb-5 p-4 rounded-4 shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}>
                    <div className="text-center mb-3">
                        <span style={{ fontFamily: "'Brush Script MT', cursive", fontSize: '1.8rem', color: '#9b111e', display: 'inline-block', transform: 'rotate(-3deg)', textShadow: '1px 1px 2px rgba(0,0,0,0.15)' }}>
                            Kuliah Terkini
                        </span>
                    </div>
                    <div className="row align-items-center">
                        <div className="col-md-5 mb-3 mb-md-0">
                            <div className="featured-poster rounded-3 overflow-hidden shadow" style={{ aspectRatio: '4/3', backgroundColor: '#9b111e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img
                                    src={kuliahFeature.image}
                                    alt={kuliahFeature.title}
                                    className="w-100 h-100"
                                    style={{ objectFit: 'cover' }}
                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                />
                                <div className="fallback-text text-white text-center p-3" style={{ position: 'absolute' }}>
                                    <i className="fas fa-mosque fa-3x mb-2 d-block opacity-75"></i>
                                    <span className="fw-bold small">{kuliahFeature.title}</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-7">
                            <h2 className="fw-bold mb-1" style={{ color: '#9b111e' }}>{kuliahFeature.title}</h2>
                            <p className="text-muted mb-2">{kuliahFeature.subtitle}</p>
                            <div className="d-flex flex-column gap-1 mb-3">
                                <span><i className="fas fa-user me-2 opacity-50"></i>{kuliahFeature.ustaz}</span>
                                <span><i className="fas fa-map-marker-alt me-2 opacity-50"></i>{kuliahFeature.location}</span>
                                <span><i className="fas fa-clock me-2 opacity-50"></i>{kuliahFeature.time}</span>
                                <span><i className="fas fa-calendar me-2 opacity-50"></i>{kuliahFeature.date}</span>
                            </div>
                            <button
                                onClick={() => handleLink(kuliahFeature.videoLink)}
                                className="btn btn-sm px-4 py-2 fw-bold"
                                style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '8px' }}
                            >
                                <i className="fab fa-youtube me-2"></i> Tonton Video
                            </button>
                        </div>
                    </div>
                </div>

                {/* Kuliah Categories List */}
                <div className="p-4 rounded-4 shadow-sm mb-4" style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                        <h3 className="fw-bold mb-0" style={{ color: '#9b111e' }}>
                            <i className="fas fa-book-open me-2"></i> Senarai Kuliah
                        </h3>
                        <button
                            onClick={handleAdd}
                            className="btn fw-bold d-flex align-items-center gap-2"
                            style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '8px', fontSize: '0.82rem', padding: '6px 14px' }}
                        >
                            <i className="fas fa-plus" /> Tambah Kuliah Baru
                        </button>
                    </div>
                    <div className="row g-4">
                        {kuliahList.map((kuliah, index) => (
                            <div key={kuliah.id} className="col-md-4 col-sm-6">
                                <div className="kuliah-card rounded-3 overflow-hidden shadow-sm h-100" style={{ backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.06)' }}>
                                    {/* Image / Color Block */}
                                    <div
                                        className="card-poster position-relative"
                                        style={{ aspectRatio: '4/3', backgroundColor: cardColors[index % cardColors.length], overflow: 'hidden' }}
                                    >
                                        <img
                                            src={kuliah.image}
                                            alt={kuliah.name}
                                            className="w-100 h-100"
                                            style={{ objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                        />
                                        {/* Overlay with icon */}
                                        <div className="d-flex align-items-center justify-content-center h-100 w-100" style={{ position: 'relative', zIndex: 1 }}>
                                            <i className="fas fa-mosque fa-2x text-white opacity-50"></i>
                                        </div>
                                        {/* Category badge */}
                                        <span className="position-absolute top-0 end-0 m-2 badge" style={{ backgroundColor: 'rgba(0,0,0,0.6)', fontSize: '0.65rem' }}>
                                            {kuliah.category}
                                        </span>
                                    </div>

                                    {/* Card Body */}
                                    <div className="p-3">
                                        <h6 className="fw-bold mb-1" style={{ fontSize: '0.85rem', color: '#9b111e', lineHeight: '1.3' }}>{kuliah.name}</h6>
                                        <p className="text-muted mb-1" style={{ fontSize: '0.75rem' }}>
                                            <i className="fas fa-user me-1 opacity-50"></i>{kuliah.ustaz}
                                        </p>
                                        <p className="text-muted mb-3" style={{ fontSize: '0.72rem' }}>
                                            <i className="fas fa-clock me-1 opacity-50"></i>{kuliah.schedule}
                                        </p>

                                        {/* Action Buttons */}
                                        <div className="d-flex gap-2">
                                            <button
                                                onClick={() => handleLink(kuliah.videoLink)}
                                                className="btn btn-sm flex-fill fw-bold"
                                                style={{ backgroundColor: '#1a1a1a', color: 'white', border: 'none', borderRadius: '6px', fontSize: '0.78rem' }}
                                            >
                                                <i className="fab fa-youtube me-1"></i> Link
                                            </button>
                                            <button
                                                onClick={() => handleEdit(kuliah.id)}
                                                className="btn btn-sm flex-fill fw-bold"
                                                style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '6px', fontSize: '0.78rem' }}
                                            >
                                                <i className="fas fa-edit me-1"></i> Edit
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .kuliah-page { min-height: 100vh; }
                .page-title { color: #9b111e; font-weight: 700; }
                .kuliah-card { transition: transform 0.2s, box-shadow 0.2s; }
                .kuliah-card:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,0.1) !important; }
                .kuliah-card .btn:hover { opacity: 0.88; transform: scale(1.02); }
                .featured-poster { position: relative; }
            `}</style>
        </div>
    );
}
