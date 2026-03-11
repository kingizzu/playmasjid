'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

const activitiesData = [
    {
        id: 1,
        title: 'Gatih Basikal Bagi Bantuan',
        date: '5 Oktober 2025',
        time: '8:00 Pagi',
        location: 'Mukim Masjid Jamek Muhammadi Kota Bharu',
        description: 'RM10 ribu untuk 100 orang anak yatim. Program berbasikal dari rumah ke rumah untuk menyampaikan bantuan kepada anak-anak yatim di bawah Mukim Masjid Jamek Muhammadi Kota Bharu.',
        image: '/assets/mosque-activities/gatih-basikal-bantuan.png',
    },
    {
        id: 2,
        title: "Solat Istisqa' (Solat Sunat Memohon Hujan)",
        date: '29 April 2024',
        time: '8:00 Pagi',
        location: 'Masjid Muhammadi Kota Bharu',
        description: 'Solat sunat memohon hujan yang dianjurkan oleh pihak pengurusan masjid bagi menghadapi musim kemarau yang panjang.',
        image: '/assets/mosque-activities/solat-istisqa.png',
    },
    {
        id: 3,
        title: 'Sarapan Bersama Komuniti',
        date: '16 Mei 2025',
        time: 'Selepas Subuh',
        location: 'Masjid Muhammadi Kota Bharu',
        description: 'Program ramah mesra bersama kariah masjid. Sarapan pagi percuma untuk semua jemaah selepas solat subuh.',
        image: '/assets/mosque-activities/sarapan-bersama.png',
    },
    {
        id: 4,
        title: 'Solat Hajat & Bacaan Yasin',
        date: 'Setiap Malam Jumaat',
        time: 'Selepas Maghrib',
        location: 'Masjid Jamek Muhammadi Kota Bharu',
        description: 'Program mingguan setiap malam Jumaat. Bacaan Yasin berjemaah dan solat hajat bagi seluruh jemaah masjid.',
        image: '/assets/mosque-activities/solat-hajat.png',
    },
    {
        id: 5,
        title: 'Kuliah Maghrib Perdana',
        date: '26 April 2025',
        time: '7:50 Malam',
        location: 'Masjid Jamek Muhammadi, Kota Bharu',
        description: 'Kuliah Maghrib perdana bagi siri kuliah ilmu yang akan diadakan secara berkala di Masjid Jamek Muhammadi.',
        image: '/assets/mosque-activities/kuliah-perdana.png',
    },
];

export default function EditActivityPage() {
    const router = useRouter();
    const params = useParams();
    const id = Number(params.id);

    const [form, setForm] = useState({
        title: '',
        date: '',
        time: '',
        location: '',
        description: '',
        image: '',
    });
    const [saved, setSaved] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const activity = activitiesData.find(a => a.id === id);
        if (activity) {
            setForm({
                title: activity.title,
                date: activity.date,
                time: activity.time,
                location: activity.location,
                description: activity.description,
                image: activity.image,
            });
        } else {
            setNotFound(true);
        }
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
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
        setSaved(true);
        setTimeout(() => {
            router.push('/activity');
        }, 1500);
    };

    if (notFound) {
        return (
            <div className="p-4 text-center">
                <h2 className="text-danger">Aktiviti tidak dijumpai.</h2>
                <Link href="/activity" className="btn btn-dark mt-3">← Kembali</Link>
            </div>
        );
    }

    return (
        <div className="edit-activity-page p-4">
            <div className="mx-auto" style={{ maxWidth: '700px' }}>

                {/* Header */}
                <div className="d-flex align-items-center gap-3 mb-4">
                    <Link href="/activity" className="btn btn-sm btn-outline-secondary rounded-3">
                        <i className="fas fa-arrow-left me-1"></i> Kembali
                    </Link>
                    <h1 className="fw-bold mb-0" style={{ color: '#9b111e', fontSize: '1.5rem' }}>
                        Sunting Aktiviti
                    </h1>
                </div>

                {saved && (
                    <div className="alert alert-success rounded-3 mb-4">
                        <i className="fas fa-check-circle me-2"></i>
                        Aktiviti berjaya dikemas kini! Mengalihkan...
                    </div>
                )}

                <div className="edit-form-card p-4 rounded-4 shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.93)' }}>
                    <form onSubmit={handleSubmit}>

                        {/* Tajuk Aktiviti */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">Tajuk Aktiviti</label>
                            <input
                                type="text"
                                name="title"
                                className="form-control rounded-3"
                                value={form.title}
                                onChange={handleChange}
                                required
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Tarikh */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">
                                <i className="fas fa-calendar me-1 opacity-50"></i> Tarikh
                            </label>
                            <input
                                type="text"
                                name="date"
                                className="form-control rounded-3"
                                value={form.date}
                                onChange={handleChange}
                                placeholder="cth: 5 Oktober 2025"
                                required
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Masa */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">
                                <i className="fas fa-clock me-1 opacity-50"></i> Masa
                            </label>
                            <input
                                type="text"
                                name="time"
                                className="form-control rounded-3"
                                value={form.time}
                                onChange={handleChange}
                                placeholder="cth: 8:00 Pagi"
                                required
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
                        </div>

                        {/* Lokasi */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold small">
                                <i className="fas fa-map-marker-alt me-1 opacity-50"></i> Lokasi
                            </label>
                            <input
                                type="text"
                                name="location"
                                className="form-control rounded-3"
                                value={form.location}
                                onChange={handleChange}
                                required
                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                            />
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

            <style jsx>{`
                .edit-activity-page { min-height: 100vh; }
                .form-control:focus { border-color: #9b111e !important; box-shadow: 0 0 0 0.15rem rgba(155,17,30,0.15) !important; }
            `}</style>
        </div>
    );
}
