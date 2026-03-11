'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const THEME = '#9b111e';
const CATEGORIES = ['KELAS TAFAQQUH', 'KULIAH SUBUH', 'KULIAH MAGHRIB', 'KULIAH DHUHA', 'KULIAH JUMAAT'];

export default function NewKuliahPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [form, setForm] = useState({
        name: '',
        ustaz: '',
        schedule: '',
        location: '',
        description: '',
        videoLink: '',
        category: 'KULIAH MAGHRIB',
        registrationRequired: false,
    });
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [saved, setSaved] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const target = e.target as HTMLInputElement;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        setForm(prev => ({ ...prev, [target.name]: value }));
        setErrors(prev => ({ ...prev, [target.name]: '' }));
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
        if (!form.name.trim()) err.name = 'Tajuk kuliah diperlukan.';
        if (!form.ustaz.trim()) err.ustaz = 'Nama ustaz diperlukan.';
        if (!form.schedule.trim()) err.schedule = 'Jadual diperlukan.';
        return err;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const err = validate();
        if (Object.keys(err).length > 0) { setErrors(err); return; }
        setSaved(true);
        setTimeout(() => router.push('/my-kuliah'), 1500);
    };

    return (
        <div className="new-kuliah-page p-4">
            <div className="mx-auto" style={{ maxWidth: '700px' }}>

                {/* Header */}
                <div className="d-flex align-items-center gap-3 mb-4">
                    <Link href="/my-kuliah" className="btn btn-sm btn-outline-secondary rounded-3">
                        <i className="fas fa-arrow-left me-1"></i> Kembali
                    </Link>
                    <h1 className="fw-bold mb-0" style={{ color: THEME, fontSize: '1.5rem' }}>
                        Tambah Kuliah Baru
                    </h1>
                </div>

                {saved && (
                    <div className="alert alert-success rounded-3 mb-4">
                        <i className="fas fa-check-circle me-2"></i>
                        Kuliah berjaya ditambah! Mengalihkan...
                    </div>
                )}

                <div className="p-4 rounded-4 shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.93)' }}>
                    <form onSubmit={handleSubmit} noValidate>

                        {/* Tajuk */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">
                                Tajuk Kuliah <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                className={`form-control rounded-3 ${errors.name ? 'is-invalid' : ''}`}
                                value={form.name}
                                onChange={handleChange}
                                placeholder="cth: KULIAH MAGHRIB: TAUBAT"
                                style={{ borderColor: errors.name ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                        </div>

                        {/* Kategori */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Kategori</label>
                            <select
                                name="category"
                                className="form-select rounded-3"
                                value={form.category}
                                onChange={handleChange}
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            >
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        {/* Ustaz */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">
                                Ustaz / Penceramah <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="ustaz"
                                className={`form-control rounded-3 ${errors.ustaz ? 'is-invalid' : ''}`}
                                value={form.ustaz}
                                onChange={handleChange}
                                placeholder="cth: Al Fadhil Ustaz Ahmad bin Zaki"
                                style={{ borderColor: errors.ustaz ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                            {errors.ustaz && <div className="invalid-feedback">{errors.ustaz}</div>}
                        </div>

                        {/* Jadual & Lokasi */}
                        <div className="row g-3 mb-3">
                            <div className="col-md-6">
                                <label className="form-label fw-semibold small">
                                    <i className="fas fa-clock me-1 opacity-50"></i>
                                    Jadual <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="schedule"
                                    className={`form-control rounded-3 ${errors.schedule ? 'is-invalid' : ''}`}
                                    value={form.schedule}
                                    onChange={handleChange}
                                    placeholder="cth: Setiap Isnin, Selepas Maghrib"
                                    style={{ borderColor: errors.schedule ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                                {errors.schedule && <div className="invalid-feedback">{errors.schedule}</div>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold small">
                                    <i className="fas fa-map-marker-alt me-1 opacity-50"></i>
                                    Lokasi
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    className="form-control rounded-3"
                                    value={form.location}
                                    onChange={handleChange}
                                    placeholder="cth: Masjid Muhammadi"
                                    style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                            </div>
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
                                placeholder="Huraikan kuliah ini..."
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Gambar Upload */}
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
                                style={{ backgroundColor: THEME, color: 'white', border: 'none', borderRadius: '10px' }}
                                disabled={saved}
                            >
                                <i className="fas fa-plus me-2"></i> Tambah Kuliah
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

            <style>{`
                .new-kuliah-page { min-height: 100vh; }
                .form-control:focus, .form-select:focus {
                    border-color: #9b111e !important;
                    box-shadow: 0 0 0 0.15rem rgba(155,17,30,0.15) !important;
                }
            `}</style>
        </div>
    );
}
