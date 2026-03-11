'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const STATUS_OPTIONS = ['Akan Datang', 'Berterusan', 'Selesai'];

export default function NewActivityPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        title: '',
        date: '',
        time: '',
        location: '',
        description: '',
        status: 'Akan Datang',
    });
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [saved, setSaved] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setImagePreview(reader.result as string);
        reader.readAsDataURL(file);
    };

    const validate = () => {
        const err: Record<string, string> = {};
        if (!form.title.trim()) err.title = 'Tajuk aktiviti diperlukan.';
        if (!form.date.trim()) err.date = 'Tarikh diperlukan.';
        if (!form.time.trim()) err.time = 'Masa diperlukan.';
        if (!form.location.trim()) err.location = 'Lokasi diperlukan.';
        return err;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const err = validate();
        if (Object.keys(err).length > 0) {
            setErrors(err);
            return;
        }
        setSaved(true);
        setTimeout(() => {
            router.push('/activity');
        }, 1500);
    };

    const THEME = '#9b111e';

    return (
        <div className="new-activity-page p-4">
            <div className="mx-auto" style={{ maxWidth: '700px' }}>

                {/* Header */}
                <div className="d-flex align-items-center gap-3 mb-4">
                    <Link href="/activity" className="btn btn-sm btn-outline-secondary rounded-3">
                        <i className="fas fa-arrow-left me-1"></i> Kembali
                    </Link>
                    <h1 className="fw-bold mb-0" style={{ color: THEME, fontSize: '1.5rem' }}>
                        Tambah Aktiviti Baru
                    </h1>
                </div>

                {saved && (
                    <div className="alert alert-success rounded-3 mb-4">
                        <i className="fas fa-check-circle me-2"></i>
                        Aktiviti berjaya ditambah! Mengalihkan...
                    </div>
                )}

                <div className="p-4 rounded-4 shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.93)' }}>
                    <form onSubmit={handleSubmit} noValidate>

                        {/* Tajuk */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">
                                Tajuk Aktiviti <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="title"
                                className={`form-control rounded-3 ${errors.title ? 'is-invalid' : ''}`}
                                value={form.title}
                                onChange={handleChange}
                                placeholder="cth: Kuliah Subuh Bulanan"
                                style={{ borderColor: errors.title ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                            {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                        </div>

                        {/* Status */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Status</label>
                            <select
                                name="status"
                                className="form-select rounded-3"
                                value={form.status}
                                onChange={handleChange}
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            >
                                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>

                        {/* Tarikh & Masa */}
                        <div className="row g-3 mb-3">
                            <div className="col-md-6">
                                <label className="form-label fw-semibold small">
                                    <i className="fas fa-calendar me-1 opacity-50"></i>
                                    Tarikh <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="date"
                                    className={`form-control rounded-3 ${errors.date ? 'is-invalid' : ''}`}
                                    value={form.date}
                                    onChange={handleChange}
                                    placeholder="cth: 5 Oktober 2025"
                                    style={{ borderColor: errors.date ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                                {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold small">
                                    <i className="fas fa-clock me-1 opacity-50"></i>
                                    Masa <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="time"
                                    className={`form-control rounded-3 ${errors.time ? 'is-invalid' : ''}`}
                                    value={form.time}
                                    onChange={handleChange}
                                    placeholder="cth: 8:00 Pagi"
                                    style={{ borderColor: errors.time ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                                {errors.time && <div className="invalid-feedback">{errors.time}</div>}
                            </div>
                        </div>

                        {/* Lokasi */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">
                                <i className="fas fa-map-marker-alt me-1 opacity-50"></i>
                                Lokasi <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="location"
                                className={`form-control rounded-3 ${errors.location ? 'is-invalid' : ''}`}
                                value={form.location}
                                onChange={handleChange}
                                placeholder="cth: Masjid Jamek Muhammadi Kota Bharu"
                                style={{ borderColor: errors.location ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                            {errors.location && <div className="invalid-feedback">{errors.location}</div>}
                        </div>

                        {/* Penerangan */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Penerangan / Deskripsi</label>
                            <textarea
                                name="description"
                                className="form-control rounded-3"
                                rows={4}
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Huraikan aktiviti ini..."
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Muat Naik Imej */}
                        <div className="mb-4">
                            <label className="form-label fw-semibold small">Gambar Aktiviti</label>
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
                                    minHeight: imagePreview ? 'auto' : 120,
                                    overflow: 'hidden',
                                    transition: 'border-color 0.2s',
                                }}
                            >
                                {imagePreview ? (
                                    <div className="position-relative w-100">
                                        <img src={imagePreview} alt="Preview" className="w-100 rounded-3" style={{ maxHeight: 220, objectFit: 'cover' }} />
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

                        {/* Submit */}
                        <div className="d-flex gap-3">
                            <button
                                type="submit"
                                className="btn fw-bold px-5 py-2 flex-fill"
                                style={{ backgroundColor: THEME, color: 'white', border: 'none', borderRadius: '10px' }}
                                disabled={saved}
                            >
                                <i className="fas fa-plus me-2"></i> Tambah Aktiviti
                            </button>
                            <Link
                                href="/activity"
                                className="btn fw-bold px-4 py-2"
                                style={{ backgroundColor: '#e0e0e0', color: '#444', border: 'none', borderRadius: '10px' }}
                            >
                                Batal
                            </Link>
                        </div>

                    </form>
                </div>
            </div>

            <style>{`
                .new-activity-page { min-height: 100vh; }
                .form-control:focus, .form-select:focus {
                    border-color: #9b111e !important;
                    box-shadow: 0 0 0 0.15rem rgba(155,17,30,0.15) !important;
                }
            `}</style>
        </div>
    );
}
