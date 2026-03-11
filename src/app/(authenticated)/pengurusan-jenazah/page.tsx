'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const THEME = '#9b111e';

interface ServiceDetail {
    id: number;
    name: string;
    icon: string;
    description: string;
    steps: string[];
    requirements: string[];
    contact: string;
}

const jenazahServices: ServiceDetail[] = [
    {
        id: 1,
        name: 'Mandi Jenazah',
        icon: 'fas fa-water',
        description: 'Proses memandikan jenazah mengikut hukum syarak Islam. Wajib dilakukan ke atas setiap jenazah Muslim sebelum dikafankan.',
        steps: [
            'Pastikan jenazah diletakkan di tempat yang sesuai (papan mandian).',
            'Niatkan mandi jenazah kerana Allah SWT.',
            'Bersihkan najis yang ada pada jenazah terlebih dahulu.',
            'Wudukkan jenazah seperti wuduk solat.',
            'Mandikan jenazah sebanyak 3, 5, atau 7 kali dengan air bersih.',
            'Gunakan air bercampur bidara pada basuhan pertama dan kapur barus pada basuhan terakhir.',
            'Keringkan jenazah dengan kain bersih.',
        ],
        requirements: [
            'Air bersih yang mencukupi',
            'Sabun atau bidara',
            'Kapur barus',
            'Kain untuk mengeringkan',
            'Petugas yang berkelayakan (sekurang-kurangnya 2 orang)',
        ],
        contact: 'Unit Pengurusan Jenazah: 03-XXXX XXXX',
    },
    {
        id: 2,
        name: 'Kafan',
        icon: 'fas fa-scroll',
        description: 'Proses membungkus jenazah dengan kain kafan yang bersih dan suci mengikut syariat Islam.',
        steps: [
            'Sediakan kain kafan berwarna putih yang bersih.',
            'Ukur dan potong kain kafan mengikut saiz jenazah.',
            'Lelaki: 3 lapis kain kafan. Perempuan: 5 lapis kain kafan.',
            'Sapukan kapur barus pada kain kafan.',
            'Selimutkan kain kafan dari kepala ke kaki.',
            'Ikat pada bahagian kepala, tengah, dan kaki dengan tali kain.',
        ],
        requirements: [
            'Kain putih (kapas/muslin) — minima 3 meter',
            'Kapur barus',
            'Tali kain untuk mengikat',
            'Pewangi (tidak wajib)',
        ],
        contact: 'Unit Pengurusan Jenazah: 03-XXXX XXXX',
    },
    {
        id: 3,
        name: 'Solat Jenazah',
        icon: 'fas fa-pray',
        description: 'Solat fardu kifayah yang wajib dilakukan ke atas setiap jenazah Muslim sebelum dikebumikan.',
        steps: [
            'Letakkan jenazah di hadapan imam (kepala di sebelah kanan imam).',
            'Berniat solat jenazah.',
            'Takbir pertama — baca Al-Fatihah.',
            'Takbir kedua — baca selawat ke atas Nabi Muhammad SAW.',
            'Takbir ketiga — baca doa untuk jenazah.',
            'Takbir keempat — baca doa ringkas.',
            'Salam ke kanan dan ke kiri.',
        ],
        requirements: [
            'Jemaah sekurang-kurangnya seorang lelaki Muslim',
            'Suci dari hadas besar dan kecil',
            'Menutup aurat',
            'Menghadap kiblat',
        ],
        contact: 'Imam Masjid: 03-XXXX XXXX',
    },
    {
        id: 4,
        name: 'Pengkebumian',
        icon: 'fas fa-monument',
        description: 'Proses pengebumian jenazah di tanah perkuburan Islam mengikut syariat dan peraturan tempatan.',
        steps: [
            'Dapatkan surat kematian dan permit pengebumian dari pihak berkuasa.',
            'Hubungi pihak pengurusan tanah perkuburan untuk tempahan.',
            'Gali kubur sedalam ± 1.5 meter (cukup untuk tidak bau).',
            'Turunkan jenazah ke dalam kubur dengan bahagian kanan menghadap kiblat.',
            'Tutup lahad (niche) dengan papan atau batu bata.',
            'Timbus kubur dengan tanah sehingga sedikit timbul.',
            'Baca talqin dan doa untuk si mati.',
        ],
        requirements: [
            'Surat kematian (dikeluarkan hospital/doktor)',
            'Permit pengebumian dari Jabatan Agama Islam',
            'Tempahan plot kubur',
            'Petugas (sekurang-kurangnya 4 orang)',
        ],
        contact: 'Pejabat Tanah Perkuburan: 03-XXXX XXXX',
    },
];

export default function JenazahPage() {
    const router = useRouter();
    const [activeId, setActiveId] = useState<number | null>(null);

    const toggle = (id: number) => {
        setActiveId(prev => (prev === id ? null : id));
    };

    return (
        <div className="jenazah-page p-4">
            <div className="mb-3 mx-auto" style={{ maxWidth: '760px' }}>
                <button
                    onClick={() => router.back()}
                    className="d-flex align-items-center gap-2 border-0 bg-transparent fw-semibold hover-opacity"
                    style={{ color: '#9b111e', cursor: 'pointer', fontSize: '0.9rem' }}
                >
                    <i className="fas fa-arrow-left" /> Kembali
                </button>
            </div>
            <h1 className="page-title text-center mb-2" style={{ color: THEME, fontWeight: 700 }}>
                Pengurusan Jenazah
            </h1>
            <p className="text-center text-muted mb-4" style={{ fontSize: '0.95rem' }}>
                Panduan lengkap pengurusan jenazah mengikut syariat Islam
            </p>

            <div className="jenazah-container mx-auto" style={{ maxWidth: '760px' }}>
                <div className="d-flex flex-column gap-3">
                    {jenazahServices.map(service => {
                        const isOpen = activeId === service.id;
                        return (
                            <div
                                key={service.id}
                                className="rounded-4 overflow-hidden"
                                style={{
                                    border: `2px solid ${isOpen ? THEME : 'rgba(155,17,30,0.2)'}`,
                                    transition: 'border-color 0.3s',
                                    backgroundColor: '#fff',
                                    boxShadow: isOpen ? `0 4px 20px rgba(155,17,30,0.15)` : '0 2px 8px rgba(0,0,0,0.06)',
                                }}
                            >
                                {/* Header / Toggle Button */}
                                <button
                                    onClick={() => toggle(service.id)}
                                    className="w-100 d-flex align-items-center justify-content-between p-3 border-0"
                                    style={{
                                        backgroundColor: isOpen ? `rgba(155,17,30,0.07)` : 'transparent',
                                        cursor: 'pointer',
                                        transition: 'background-color 0.25s',
                                    }}
                                    aria-expanded={isOpen}
                                >
                                    <div className="d-flex align-items-center gap-3">
                                        <div
                                            className="d-flex align-items-center justify-content-center rounded-circle shadow-sm flex-shrink-0"
                                            style={{
                                                width: 46,
                                                height: 46,
                                                backgroundColor: isOpen ? THEME : 'rgba(155,17,30,0.1)',
                                                transition: 'background-color 0.3s',
                                            }}
                                        >
                                            <i
                                                className={`${service.icon}`}
                                                style={{
                                                    fontSize: '1.1rem',
                                                    color: isOpen ? '#fff' : THEME,
                                                    transition: 'color 0.3s',
                                                }}
                                            />
                                        </div>
                                        <span style={{ fontWeight: 700, fontSize: '1.05rem', color: '#222' }}>
                                            {service.name}
                                        </span>
                                    </div>
                                    <div
                                        className="d-flex align-items-center gap-2 px-3 py-1 rounded-pill"
                                        style={{
                                            backgroundColor: isOpen ? THEME : 'rgba(155,17,30,0.12)',
                                            color: isOpen ? '#fff' : THEME,
                                            fontSize: '0.82rem',
                                            fontWeight: 600,
                                            transition: 'all 0.3s',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        <span>{isOpen ? 'Sembunyikan' : 'Lihat Maklumat'}</span>
                                        <i
                                            className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`}
                                            style={{ fontSize: '0.75rem', transition: 'transform 0.3s' }}
                                        />
                                    </div>
                                </button>

                                {/* Detail Panel */}
                                {isOpen && (
                                    <div className="px-4 py-3" style={{ borderTop: `1px solid rgba(155,17,30,0.15)`, animation: 'fadeInDown 0.25s ease' }}>
                                        {/* Description */}
                                        <p className="mb-3" style={{ color: '#555', lineHeight: 1.7, fontSize: '0.95rem' }}>
                                            {service.description}
                                        </p>

                                        <div className="row g-3">
                                            {/* Steps */}
                                            <div className="col-12 col-md-7">
                                                <h6 className="fw-bold mb-2 d-flex align-items-center gap-2" style={{ color: THEME }}>
                                                    <i className="fas fa-list-ol" /> Langkah-Langkah
                                                </h6>
                                                <ol className="ps-3 mb-0" style={{ color: '#444', fontSize: '0.88rem', lineHeight: 1.9 }}>
                                                    {service.steps.map((step, i) => (
                                                        <li key={i}>{step}</li>
                                                    ))}
                                                </ol>
                                            </div>

                                            {/* Requirements + Contact */}
                                            <div className="col-12 col-md-5 d-flex flex-column gap-3">
                                                <div className="rounded-3 p-3" style={{ backgroundColor: 'rgba(155,17,30,0.05)', border: '1px solid rgba(155,17,30,0.12)' }}>
                                                    <h6 className="fw-bold mb-2 d-flex align-items-center gap-2" style={{ color: THEME }}>
                                                        <i className="fas fa-clipboard-check" /> Keperluan
                                                    </h6>
                                                    <ul className="ps-3 mb-0" style={{ color: '#444', fontSize: '0.87rem', lineHeight: 1.85 }}>
                                                        {service.requirements.map((req, i) => (
                                                            <li key={i}>{req}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div className="rounded-3 p-3 d-flex align-items-start gap-2" style={{ backgroundColor: 'rgba(155,17,30,0.07)', border: '1px solid rgba(155,17,30,0.15)' }}>
                                                    <i className="fas fa-phone-alt mt-1" style={{ color: THEME }} />
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: '0.82rem', color: THEME, marginBottom: 2 }}>Hubungi</div>
                                                        <div style={{ fontSize: '0.85rem', color: '#444' }}>{service.contact}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Footer action */}
                <div className="mt-4 text-center">
                    <button
                        className="btn fw-bold px-5 py-2 rounded-pill"
                        style={{ backgroundColor: THEME, color: '#fff', border: 'none', fontSize: '0.95rem', letterSpacing: '0.3px' }}
                    >
                        <i className="fas fa-headset me-2" />
                        Hubungi Untuk Perkhidmatan
                    </button>
                </div>
            </div>

            <style>{`
                .jenazah-page {
                    min-height: 100vh;
                }
                @keyframes fadeInDown {
                    from { opacity: 0; transform: translateY(-8px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}

