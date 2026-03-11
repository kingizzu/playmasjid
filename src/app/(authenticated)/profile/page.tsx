'use client';

import React, { useState, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
    const { user, login, avatarUrl: contextAvatar, updateAvatar } = useAuth();
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [avatarUrl, setAvatarUrl] = useState<string | null>(contextAvatar);

    // Profile state stored locally (persisted to localStorage via AuthContext update)
    const [profile, setProfile] = useState({
        name: user?.username || 'Guest',
        phone: '+60 12-345-6789',
        email: user?.email || 'user@example.com',
        address: 'Jalan Sultanah Zainab, Kota Bharu, Kelantan',
    });

    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({ ...profile });
    const [saved, setSaved] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            setAvatarUrl(result);
            updateAvatar(result); // sync to context → Header updates immediately
        };
        reader.readAsDataURL(file);
    };

    const validate = () => {
        const e: Record<string, string> = {};
        if (!form.name.trim()) e.name = 'Nama tidak boleh kosong.';
        if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Emel tidak sah.';
        if (!form.phone.trim()) e.phone = 'Nombor telefon tidak boleh kosong.';
        return e;
    };

    const handleEdit = () => {
        setForm({ ...profile });
        setErrors({});
        setSaved(false);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setErrors({});
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            return;
        }
        // Update profile state
        setProfile({ ...form });
        // Update AuthContext so the name reflects in Header etc.
        login({ username: form.name, email: form.email, isAdmin: user?.isAdmin || false });
        setIsEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="profile-page p-4">
            {/* Back Button */}
            <div className="mb-3 mx-auto" style={{ maxWidth: '620px' }}>
                <button
                    onClick={() => router.back()}
                    className="d-flex align-items-center gap-2 border-0 bg-transparent fw-semibold"
                    style={{ color: '#9b111e', cursor: 'pointer', fontSize: '0.9rem' }}
                >
                    <i className="fas fa-arrow-left" /> Kembali
                </button>
            </div>

            <h1 className="page-title text-center mb-4">Profil Saya</h1>

            <div className="profile-card mx-auto rounded-4 shadow-sm overflow-hidden" style={{ maxWidth: '620px', backgroundColor: 'rgba(255,255,255,0.94)' }}>

                {/* Avatar Header */}
                <div className="profile-hero text-center py-4 px-4" style={{ background: 'linear-gradient(135deg, #9b111e, #c0392b)' }}>
                    {/* Hidden file input */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="d-none"
                        onChange={handleAvatarChange}
                    />
                    {/* Clickable avatar */}
                    <div
                        className="profile-avatar mx-auto mb-3 rounded-circle border border-4 border-white d-flex align-items-center justify-content-center shadow position-relative"
                        style={{ width: '100px', height: '100px', cursor: 'pointer', overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)' }}
                        onClick={() => fileInputRef.current?.click()}
                        title="Klik untuk tukar gambar profil"
                    >
                        {avatarUrl ? (
                            <img src={avatarUrl} alt="Avatar" className="w-100 h-100" style={{ objectFit: 'cover' }} />
                        ) : (
                            <i className="fas fa-user fa-3x text-white"></i>
                        )}
                        {/* Camera overlay */}
                        <div className="position-absolute bottom-0 start-0 end-0 d-flex align-items-center justify-content-center"
                            style={{ backgroundColor: 'rgba(0,0,0,0.45)', height: '32px' }}>
                            <i className="fas fa-camera text-white" style={{ fontSize: '0.8rem' }}></i>
                        </div>
                    </div>
                    <h2 className="fw-bold text-white mb-0" style={{ fontSize: '1.3rem' }}>{profile.name}</h2>
                    <p className="text-white opacity-75 small mb-1">{profile.email}</p>
                    <p className="text-white opacity-50" style={{ fontSize: '0.72rem' }}>Klik gambar untuk tukar foto profil</p>
                </div>

                <div className="p-4">
                    {/* Success Banner */}
                    {saved && (
                        <div className="alert rounded-3 mb-4 d-flex align-items-center gap-2" style={{ backgroundColor: 'rgba(39,174,96,0.12)', color: '#1e8449', border: '1px solid rgba(39,174,96,0.25)' }}>
                            <i className="fas fa-check-circle"></i>
                            Profil berjaya dikemas kini!
                        </div>
                    )}

                    {/* VIEW MODE */}
                    {!isEditing && (
                        <>
                            <div className="profile-details mb-4">
                                {[
                                    { icon: 'fa-user', label: 'Nama', value: profile.name, color: '#9b111e' },
                                    { icon: 'fa-phone', label: 'Telefon', value: profile.phone, color: '#e67e22' },
                                    { icon: 'fa-envelope', label: 'Emel', value: profile.email, color: '#9b111e' },
                                    { icon: 'fa-map-marker-alt', label: 'Alamat', value: profile.address, color: '#e67e22' },
                                ].map(item => (
                                    <div key={item.label} className="d-flex align-items-start mb-3 p-3 rounded-3" style={{ backgroundColor: '#fafafa', border: '1px solid rgba(0,0,0,0.05)' }}>
                                        <div className="me-3 rounded-circle d-flex align-items-center justify-content-center text-white flex-shrink-0"
                                            style={{ width: '38px', height: '38px', backgroundColor: item.color }}>
                                            <i className={`fas ${item.icon} small`}></i>
                                        </div>
                                        <div>
                                            <div className="text-muted" style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.label}</div>
                                            <div className="fw-semibold" style={{ fontSize: '0.9rem' }}>{item.value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="d-flex flex-column gap-2">
                                <button
                                    onClick={handleEdit}
                                    className="btn fw-bold py-2"
                                    style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '10px' }}
                                >
                                    <i className="fas fa-edit me-2"></i> Kemaskini Profil
                                </button>
                                <button
                                    onClick={() => setDeleteConfirm(true)}
                                    className="btn btn-link text-danger small text-decoration-none"
                                >
                                    PADAM AKAUN <i className="fas fa-trash ms-1"></i>
                                </button>
                            </div>
                        </>
                    )}

                    {/* EDIT MODE */}
                    {isEditing && (
                        <form onSubmit={handleSubmit}>
                            <h6 className="fw-bold mb-3" style={{ color: '#9b111e' }}>
                                <i className="fas fa-edit me-2"></i>Edit Maklumat Profil
                            </h6>

                            {/* Name */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold small">Nama Penuh</label>
                                <input
                                    type="text"
                                    name="name"
                                    className={`form-control rounded-3 ${errors.name ? 'is-invalid' : ''}`}
                                    value={form.name}
                                    onChange={handleChange}
                                    style={{ borderColor: errors.name ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                            </div>

                            {/* Phone */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold small">Nombor Telefon</label>
                                <input
                                    type="text"
                                    name="phone"
                                    className={`form-control rounded-3 ${errors.phone ? 'is-invalid' : ''}`}
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="+60 12-345-6789"
                                    style={{ borderColor: errors.phone ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                            </div>

                            {/* Email */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold small">Emel</label>
                                <input
                                    type="email"
                                    name="email"
                                    className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                                    value={form.email}
                                    onChange={handleChange}
                                    style={{ borderColor: errors.email ? '#dc3545' : '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                            </div>

                            {/* Address */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold small">Alamat</label>
                                <textarea
                                    name="address"
                                    className="form-control rounded-3"
                                    rows={2}
                                    value={form.address}
                                    onChange={handleChange}
                                    style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                                />
                            </div>

                            <div className="d-flex gap-3">
                                <button
                                    type="submit"
                                    className="btn fw-bold py-2 flex-fill"
                                    style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '10px' }}
                                >
                                    <i className="fas fa-save me-2"></i> Simpan Perubahan
                                </button>
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="btn fw-bold py-2 px-4"
                                    style={{ backgroundColor: '#e0e0e0', color: '#444', border: 'none', borderRadius: '10px' }}
                                >
                                    Batal
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {/* Delete Confirm Modal */}
            {deleteConfirm && (
                <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999 }}>
                    <div className="bg-white rounded-4 p-4 shadow-lg text-center" style={{ maxWidth: '360px', width: '90%' }}>
                        <i className="fas fa-exclamation-triangle fa-2x text-danger mb-3 d-block"></i>
                        <h5 className="fw-bold mb-2">Padam Akaun?</h5>
                        <p className="text-muted small mb-4">Tindakan ini tidak boleh dibatalkan. Semua data anda akan dipadam.</p>
                        <div className="d-flex gap-3 justify-content-center">
                            <button
                                className="btn fw-bold px-4"
                                style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '8px' }}
                                onClick={() => setDeleteConfirm(false)}
                            >
                                Ya, Padam
                            </button>
                            <button
                                className="btn fw-bold px-4"
                                style={{ backgroundColor: '#e0e0e0', color: '#444', border: 'none', borderRadius: '8px' }}
                                onClick={() => setDeleteConfirm(false)}
                            >
                                Batal
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                .profile-page { min-height: 100vh; padding-top: 20px; }
                .page-title { color: #9b111e; font-weight: 700; }
                .form-control:focus { border-color: #9b111e !important; box-shadow: 0 0 0 0.15rem rgba(155,17,30,0.15) !important; }
            `}</style>
        </div>
    );
}
