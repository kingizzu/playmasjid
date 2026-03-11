'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

const kuliahData = [
    {
        id: 1,
        name: 'KULIAH MAGHRIB',
        ustaz: 'Al Fadhil Ustaz Latfi bin Awang Man',
        schedule: 'Setiap Isnin, Selepas Solat Maghrib',
        location: 'Masjid Muhammadi',
        description: 'Kuliah maghrib mingguan tentang tarbiyah dan penyucian nafsu.',
        image: '/assets/kuliah/kuliah-maghrib-nafsu.jpg',
        videoLink: 'https://youtu.be/ZY-5983G3rM?si=h8YCabvBjYBe2iIW',
        registrationRequired: false,
    },
    {
        id: 2,
        name: 'PENGAJIAN KITAB HIKAM',
        ustaz: 'Tuan Guru Baba Haji Abdul Rahman bin Omar',
        schedule: 'Setiap Rabu, Selepas Solat Maghrib',
        location: 'Masjid Muhammadi',
        description: "Pengajian mendalam Kitab Al-Hikam oleh Ibnu Ata'illah.",
        image: '/assets/kuliah/kuliah-subuh.jpg',
        videoLink: 'https://youtu.be/o371zc4y9ZE?si=7Qpvk1Wj21Ym5gt-',
        registrationRequired: false,
    },
    {
        id: 3,
        name: 'KULIAH MAGHRIB: KENAL DIRI',
        ustaz: 'Al Fadhil Ustaz Hairul Azizi bin Mokhtar',
        schedule: 'Setiap Jumaat, Selepas Solat Maghrib',
        location: 'Masjid Muhammadi',
        description: 'Siri kuliah tentang mengenal diri dan hakikat manusia.',
        image: '/assets/kuliah/kuliah-kenal-diri.jpg',
        videoLink: 'https://youtu.be/4mPDd9FmQX8?si=eRi5AqiDKmHU8kKS',
        registrationRequired: false,
    },
    {
        id: 4,
        name: 'KULIAH MAGHRIB: KASIH SAYANG ALLAH',
        ustaz: 'Al Fadhil Ustaz Muhammad Azul',
        schedule: 'Setiap Sabtu, Selepas Solat Maghrib',
        location: 'Masjid Muhammadi',
        description: 'Kuliah tentang keluasan kasih sayang Allah kepada hambanya.',
        image: '/assets/kuliah/kuliah-kasih-sayang.jpg',
        videoLink: 'https://youtu.be/KiCopB9c-rM?si=n_a8-uVtRrrHJaBZ',
        registrationRequired: false,
    },
    {
        id: 5,
        name: 'KULIAH MAGHRIB: KEMATIAN',
        ustaz: 'Penceramah Bebas',
        schedule: 'Khamis, 7:30 Malam',
        location: 'Masjid Muhammadi',
        description: 'Kuliah peringatan tentang kematian dan persediaan menghadapinya.',
        image: '/assets/kuliah/kuliah-kematian.jpg',
        videoLink: 'https://youtu.be/lrmy_PpEj58?si=fo-DX8t-9VCpKovw',
        registrationRequired: true,
    },
];

export default function EditKuliahPage() {
    const router = useRouter();
    const params = useParams();
    const id = Number(params.id);

    const [form, setForm] = useState({
        name: '',
        ustaz: '',
        schedule: '',
        location: '',
        description: '',
        image: '',
        videoLink: '',
        registrationRequired: false,
    });
    const [saved, setSaved] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const kuliah = kuliahData.find(k => k.id === id);
        if (kuliah) {
            setForm({
                name: kuliah.name,
                ustaz: kuliah.ustaz,
                schedule: kuliah.schedule,
                location: kuliah.location,
                description: kuliah.description,
                image: kuliah.image,
                videoLink: kuliah.videoLink,
                registrationRequired: kuliah.registrationRequired,
            });
        } else {
            setNotFound(true);
        }
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const target = e.target as HTMLInputElement;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        setForm(prev => ({ ...prev, [target.name]: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setImagePreview(reader.result as string);
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would send data to a backend
        setSaved(true);
        setTimeout(() => {
            router.push('/my-kuliah');
        }, 1500);
    };

    if (notFound) {
        return (
            <div className="p-4 text-center">
                <h2 className="text-danger">Kuliah tidak dijumpai.</h2>
                <Link href="/my-kuliah" className="btn btn-dark mt-3">← Kembali</Link>
            </div>
        );
    }

    return (
        <div className="edit-kuliah-page p-4">
            <div className="mx-auto" style={{ maxWidth: '700px' }}>
                {/* Header */}
                <div className="d-flex align-items-center gap-3 mb-4">
                    <Link href="/my-kuliah" className="btn btn-sm btn-outline-secondary rounded-3">
                        <i className="fas fa-arrow-left me-1"></i> Kembali
                    </Link>
                    <h1 className="fw-bold mb-0" style={{ color: '#9b111e', fontSize: '1.5rem' }}>
                        Edit Kuliah
                    </h1>
                </div>

                {saved && (
                    <div className="alert alert-success rounded-3 mb-4">
                        <i className="fas fa-check-circle me-2"></i>
                        Maklumat berjaya dikemas kini! Mengalihkan...
                    </div>
                )}

                <div className="edit-form-card p-4 rounded-4 shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.93)' }}>
                    <form onSubmit={handleSubmit}>
                        {/* Tajuk Kuliah */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Tajuk Kuliah</label>
                            <input
                                type="text"
                                name="name"
                                className="form-control rounded-3"
                                value={form.name}
                                onChange={handleChange}
                                required
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Ustaz / Penceramah */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Ustaz / Penceramah</label>
                            <input
                                type="text"
                                name="ustaz"
                                className="form-control rounded-3"
                                value={form.ustaz}
                                onChange={handleChange}
                                required
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Jadual / Masa */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Jadual / Masa</label>
                            <input
                                type="text"
                                name="schedule"
                                className="form-control rounded-3"
                                value={form.schedule}
                                onChange={handleChange}
                                required
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Lokasi */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Lokasi</label>
                            <input
                                type="text"
                                name="location"
                                className="form-control rounded-3"
                                value={form.location}
                                onChange={handleChange}
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Penerangan */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Penerangan / Deskripsi</label>
                            <textarea
                                name="description"
                                className="form-control rounded-3"
                                rows={3}
                                value={form.description}
                                onChange={handleChange}
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Muat Naik Gambar */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Gambar Kuliah</label>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                className="d-none"
                                onChange={handleImageChange}
                            />
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="rounded-3 d-flex flex-column align-items-center justify-content-center"
                                style={{
                                    border: '2px dashed rgba(155,17,30,0.35)',
                                    backgroundColor: 'rgba(155,17,30,0.03)',
                                    cursor: 'pointer',
                                    minHeight: (imagePreview || form.image) ? 'auto' : 120,
                                    overflow: 'hidden',
                                }}
                            >
                                {(imagePreview || form.image) ? (
                                    <div className="position-relative w-100">
                                        <img
                                            src={imagePreview ?? form.image}
                                            alt="Preview"
                                            className="w-100 rounded-3"
                                            style={{ maxHeight: 220, objectFit: 'cover' }}
                                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                        />
                                        <div className="position-absolute bottom-0 end-0 m-2">
                                            <span className="badge" style={{ backgroundColor: 'rgba(0,0,0,0.6)', fontSize: '0.72rem' }}>
                                                <i className="fas fa-pencil-alt me-1" /> Tukar gambar
                                            </span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-4 px-3">
                                        <i className="fas fa-cloud-upload-alt" style={{ fontSize: '2rem', color: 'rgba(155,17,30,0.4)' }} />
                                        <div className="mt-2" style={{ fontSize: '0.85rem', color: '#888' }}>Klik untuk muat naik gambar</div>
                                        <div style={{ fontSize: '0.75rem', color: '#bbb' }}>PNG, JPG, WEBP</div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Video Link */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">
                                <i className="fab fa-youtube me-1 text-danger"></i> Pautan Video (YouTube)
                            </label>
                            <div className="input-group">
                                <input
                                    type="url"
                                    name="videoLink"
                                    className="form-control rounded-3"
                                    value={form.videoLink}
                                    onChange={handleChange}
                                    placeholder="https://youtu.be/..."
                                    style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                                {form.videoLink && (
                                    <a
                                        href={form.videoLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-sm"
                                        style={{ backgroundColor: '#ff0000', color: 'white', borderRadius: '0 8px 8px 0' }}
                                    >
                                        <i className="fab fa-youtube"></i>
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Registration Required */}
                        <div className="mb-4 form-check">
                            <input
                                type="checkbox"
                                name="registrationRequired"
                                className="form-check-input"
                                id="registrationRequired"
                                checked={form.registrationRequired}
                                onChange={handleChange}
                            />
                            <label className="form-check-label small fw-semibold" htmlFor="registrationRequired">
                                Pendaftaran Diperlukan
                            </label>
                        </div>

                        {/* Submit */}
                        <div className="d-flex gap-3">
                            <button
                                type="submit"
                                className="btn fw-bold px-5 py-2 flex-fill"
                                style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '10px' }}
                            >
                                <i className="fas fa-save me-2"></i> Simpan Perubahan
                            </button>
                            <Link
                                href="/my-kuliah"
                                className="btn fw-bold px-4 py-2"
                                style={{ backgroundColor: '#e0e0e0', color: '#444', border: 'none', borderRadius: '10px' }}
                            >
                                Batal
                            </Link>
                        </div>
                    </form>
                </div>
            </div>

            <style jsx>{`
                .edit-kuliah-page { min-height: 100vh; }
                .form-control:focus { border-color: #9b111e !important; box-shadow: 0 0 0 0.15rem rgba(155,17,30,0.15) !important; }
            `}</style>
        </div>
    );
}
