'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

type FrequencyKey = 'harian' | 'mingguan' | 'bulanan' | 'tahunan';

const frequencyMultiplier: Record<FrequencyKey, number> = {
    harian: 365,
    mingguan: 52,
    bulanan: 12,
    tahunan: 1,
};

const frequencyLabel: Record<FrequencyKey, string> = {
    harian: 'Harian',
    mingguan: 'Mingguan',
    bulanan: 'Bulanan',
    tahunan: 'Tahunan',
};

type InfaqCategory = {
    id: number;
    name: string;
    icon: string;
    description: string;
    defaultAmount: number;
};

const infaqCategories: InfaqCategory[] = [
    {
        id: 1,
        name: 'Dana Pendidikan',
        icon: 'fas fa-graduation-cap',
        description: 'Sumbangan untuk program pendidikan dan penyelenggaraan sekolah agama.',
        defaultAmount: 5,
    },
    {
        id: 2,
        name: 'Sarapan Selepas Subuh',
        icon: 'fas fa-utensils',
        description: 'Sumbangan untuk menyediakan sarapan pagi selepas solat Subuh berjemaah.',
        defaultAmount: 3,
    },
    {
        id: 3,
        name: 'Pembangunan Masjid',
        icon: 'fas fa-mosque',
        description: 'Sumbangan untuk pembinaan dan penyelenggaraan masjid.',
        defaultAmount: 10,
    },
];

type CategoryState = {
    amount: string;
    frequency: FrequencyKey;
    result: number | null;
};

export default function MyInfaqPage() {
    const router = useRouter();
    const [states, setStates] = useState<Record<number, CategoryState>>(
        Object.fromEntries(
            infaqCategories.map(c => [
                c.id,
                { amount: String(c.defaultAmount), frequency: 'bulanan', result: null },
            ])
        )
    );

    const [showSummary, setShowSummary] = useState(false);
    const [savedAmounts, setSavedAmounts] = useState<Record<number, number>>({});

    const handleChange = (id: number, field: keyof CategoryState, value: string) => {
        setStates(prev => ({
            ...prev,
            [id]: { ...prev[id], [field]: value, result: null },
        }));
    };

    const handleCalculate = (id: number) => {
        const s = states[id];
        const amt = parseFloat(s.amount);
        if (isNaN(amt) || amt <= 0) return;
        const yearly = amt * frequencyMultiplier[s.frequency];
        setStates(prev => ({
            ...prev,
            [id]: { ...prev[id], result: yearly },
        }));
    };

    const handleSave = (id: number) => {
        const s = states[id];
        const amt = parseFloat(s.amount);
        if (isNaN(amt) || amt <= 0) return;
        setSavedAmounts(prev => ({ ...prev, [id]: amt }));
        // Show brief saved flash
        setStates(prev => ({ ...prev, [id]: { ...prev[id] } }));
    };

    const totalMonthly = infaqCategories.reduce((sum, cat) => {
        const s = states[cat.id];
        const amt = parseFloat(s.amount) || 0;
        const monthly = s.frequency === 'harian' ? amt * 30
            : s.frequency === 'mingguan' ? amt * 4
                : s.frequency === 'bulanan' ? amt
                    : amt / 12;
        return sum + monthly;
    }, 0);

    const totalYearly = infaqCategories.reduce((sum, cat) => {
        const s = states[cat.id];
        const amt = parseFloat(s.amount) || 0;
        return sum + amt * frequencyMultiplier[s.frequency];
    }, 0);

    return (
        <div className="infaq-page p-4">
            <div className="mb-3 mx-auto" style={{ maxWidth: '800px' }}>
                <button
                    onClick={() => router.back()}
                    className="d-flex align-items-center gap-2 border-0 bg-transparent fw-semibold hover-opacity"
                    style={{ color: '#9b111e', cursor: 'pointer', fontSize: '0.9rem' }}
                >
                    <i className="fas fa-arrow-left" /> Kembali
                </button>
            </div>
            <h1 className="page-title text-center mb-1">Infaq Saya</h1>
            <p className="text-center text-muted small mb-4">Kira dan urus sumbangan infaq anda</p>

            <div className="mx-auto" style={{ maxWidth: '800px' }}>

                {/* Category Cards */}
                <div className="row g-4 mb-4">
                    {infaqCategories.map(cat => {
                        const s = states[cat.id];
                        return (
                            <div key={cat.id} className="col-md-4">
                                <div className="infaq-card rounded-4 shadow-sm h-100 overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.93)', border: '1px solid rgba(0,0,0,0.06)' }}>
                                    {/* Card header */}
                                    <div className="px-3 py-3 d-flex align-items-center gap-2" style={{ backgroundColor: 'rgba(155,17,30,0.08)', borderBottom: '1px solid rgba(155,17,30,0.1)' }}>
                                        <div className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '38px', height: '38px', backgroundColor: '#9b111e' }}>
                                            <i className={`${cat.icon} text-white small`}></i>
                                        </div>
                                        <div>
                                            <div className="fw-bold" style={{ fontSize: '0.88rem', color: '#9b111e' }}>{cat.name}</div>
                                        </div>
                                    </div>

                                    {/* Card body */}
                                    <div className="p-3">
                                        <p className="text-muted mb-3" style={{ fontSize: '0.75rem', lineHeight: '1.5' }}>{cat.description}</p>

                                        {/* Amount input */}
                                        <div className="mb-2">
                                            <label className="form-label fw-semibold small mb-1">Jumlah (RM)</label>
                                            <div className="input-group input-group-sm">
                                                <span className="input-group-text" style={{ backgroundColor: '#f8f8f8', borderColor: '#ddd', color: '#9b111e', fontWeight: 700 }}>RM</span>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.50"
                                                    className="form-control"
                                                    value={s.amount}
                                                    onChange={e => handleChange(cat.id, 'amount', e.target.value)}
                                                    style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                                                />
                                            </div>
                                        </div>

                                        {/* Frequency select */}
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold small mb-1">Kekerapan</label>
                                            <select
                                                className="form-select form-select-sm"
                                                value={s.frequency}
                                                onChange={e => handleChange(cat.id, 'frequency', e.target.value)}
                                                style={{ borderColor: '#ddd', backgroundColor: '#f8f8f8' }}
                                            >
                                                {(Object.keys(frequencyLabel) as FrequencyKey[]).map(f => (
                                                    <option key={f} value={f}>{frequencyLabel[f]}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Result display */}
                                        {s.result !== null && (
                                            <div className="mb-3 p-2 rounded-3 text-center" style={{ backgroundColor: 'rgba(155,17,30,0.06)', border: '1px solid rgba(155,17,30,0.15)' }}>
                                                <div className="text-muted" style={{ fontSize: '0.7rem' }}>Jumlah setahun</div>
                                                <div className="fw-bold" style={{ color: '#9b111e', fontSize: '1.1rem' }}>RM {s.result.toFixed(2)}</div>
                                            </div>
                                        )}

                                        {/* Buttons */}
                                        <div className="d-flex gap-2">
                                            <button
                                                onClick={() => handleCalculate(cat.id)}
                                                className="btn btn-sm fw-bold flex-fill"
                                                style={{ backgroundColor: '#1a1a1a', color: 'white', border: 'none', borderRadius: '7px', fontSize: '0.78rem' }}
                                            >
                                                <i className="fas fa-calculator me-1"></i> Kira
                                            </button>
                                            <button
                                                onClick={() => handleSave(cat.id)}
                                                className="btn btn-sm fw-bold flex-fill"
                                                style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '7px', fontSize: '0.78rem' }}
                                            >
                                                <i className="fas fa-save me-1"></i> Simpan
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Summary Calculator */}
                <div className="rounded-4 shadow-sm p-4" style={{ backgroundColor: 'rgba(255,255,255,0.93)', border: '1px solid rgba(0,0,0,0.06)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="fw-bold mb-0" style={{ color: '#9b111e' }}>
                            <i className="fas fa-chart-pie me-2"></i> Ringkasan Infaq
                        </h5>
                        <button
                            onClick={() => setShowSummary(!showSummary)}
                            className="btn btn-sm"
                            style={{ backgroundColor: '#9b111e', color: 'white', border: 'none', borderRadius: '7px', fontSize: '0.78rem' }}
                        >
                            {showSummary ? 'Sembunyikan' : 'Lihat Ringkasan'}
                        </button>
                    </div>

                    {showSummary && (
                        <>
                            <div className="table-responsive mb-3">
                                <table className="table table-sm table-borderless mb-0">
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid rgba(155,17,30,0.15)' }}>
                                            <th className="small text-muted fw-semibold">Kategori</th>
                                            <th className="small text-muted fw-semibold text-end">Jumlah</th>
                                            <th className="small text-muted fw-semibold text-end">Kekerapan</th>
                                            <th className="small text-muted fw-semibold text-end">Sebulan</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {infaqCategories.map(cat => {
                                            const s = states[cat.id];
                                            const amt = parseFloat(s.amount) || 0;
                                            const monthly = s.frequency === 'harian' ? amt * 30
                                                : s.frequency === 'mingguan' ? amt * 4
                                                    : s.frequency === 'bulanan' ? amt
                                                        : amt / 12;
                                            return (
                                                <tr key={cat.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                                                    <td className="small py-2">
                                                        <i className={`${cat.icon} me-2`} style={{ color: '#9b111e', opacity: 0.7 }}></i>
                                                        {cat.name}
                                                    </td>
                                                    <td className="small text-end py-2">RM {amt.toFixed(2)}</td>
                                                    <td className="small text-end py-2">{frequencyLabel[s.frequency]}</td>
                                                    <td className="small text-end fw-semibold py-2" style={{ color: '#9b111e' }}>RM {monthly.toFixed(2)}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            <div className="row g-3">
                                <div className="col-6">
                                    <div className="p-3 rounded-3 text-center" style={{ backgroundColor: 'rgba(155,17,30,0.06)', border: '1px solid rgba(155,17,30,0.12)' }}>
                                        <div className="text-muted small">Jumlah Sebulan</div>
                                        <div className="fw-bold h5 mb-0" style={{ color: '#9b111e' }}>RM {totalMonthly.toFixed(2)}</div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="p-3 rounded-3 text-center" style={{ backgroundColor: 'rgba(26,107,60,0.06)', border: '1px solid rgba(26,107,60,0.12)' }}>
                                        <div className="text-muted small">Jumlah Setahun</div>
                                        <div className="fw-bold h5 mb-0" style={{ color: '#1a6b3c' }}>RM {totalYearly.toFixed(2)}</div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>

            </div>

            <style jsx>{`
                .infaq-page { min-height: 100vh; }
                .page-title { color: #9b111e; font-weight: 700; }
                .infaq-card { transition: transform 0.2s, box-shadow 0.2s; }
                .infaq-card:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,0.1) !important; }
                .form-control:focus, .form-select:focus { border-color: #9b111e !important; box-shadow: 0 0 0 0.15rem rgba(155,17,30,0.15) !important; }
            `}</style>
        </div>
    );
}
