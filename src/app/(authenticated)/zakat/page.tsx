'use client';

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

const THEME = '#9b111e';
const ZAKAT_RATE = 0.025; // 2.5%

// Current approximate Malaysian market rates (user can override via input)
const DEFAULTS = {
    gold: { pricePerGram: 380, nisabGrams: 85 },   // 85g gold nisab
    silver: { pricePerGram: 4.5, nisabGrams: 595 }, // 595g silver nisab
};

type Category = 'gold' | 'silver' | 'shares' | 'money';

interface Result {
    zakatAmount: number;
    totalValue: number;
    nisabValue: number;
    meetsNisab: boolean;
    nisabGrams?: number;
    weightOwned?: number;
}

const CATEGORIES: { key: Category; label: string; labelMs: string; icon: string }[] = [
    { key: 'gold', label: 'Zakat Emas', labelMs: 'Emas', icon: 'fas fa-ring' },
    { key: 'silver', label: 'Zakat Perak', labelMs: 'Perak', icon: 'fas fa-coins' },
    { key: 'shares', label: 'Zakat Saham', labelMs: 'Saham', icon: 'fas fa-chart-line' },
    { key: 'money', label: 'Zakat Wang Simpanan', labelMs: 'Wang Simpanan', icon: 'fas fa-wallet' },
];

export default function ZakatPage() {
    const router = useRouter();
    const [category, setCategory] = useState<Category>('gold');
    const [result, setResult] = useState<Result | null>(null);
    const [calculated, setCalculated] = useState(false);

    // Gold fields
    const [goldWeight, setGoldWeight] = useState('');
    const [goldPrice, setGoldPrice] = useState(String(DEFAULTS.gold.pricePerGram));

    // Silver fields
    const [silverWeight, setSilverWeight] = useState('');
    const [silverPrice, setSilverPrice] = useState(String(DEFAULTS.silver.pricePerGram));

    // Shares fields
    const [shareValue, setShareValue] = useState('');         // current market value of shares
    const [shareNisab, setShareNisab] = useState('');         // nisab in MYR (user inputs silver nisab value)

    // Money fields
    const [savings, setSavings] = useState('');               // total savings
    const [moneyNisab, setMoneyNisab] = useState('');         // nisab in MYR

    const calculate = useCallback(() => {
        let res: Result;

        if (category === 'gold') {
            const w = parseFloat(goldWeight) || 0;
            const p = parseFloat(goldPrice) || 0;
            const nisabVal = DEFAULTS.gold.nisabGrams * p;
            const totalVal = w * p;
            const meets = w >= DEFAULTS.gold.nisabGrams;
            res = {
                zakatAmount: meets ? totalVal * ZAKAT_RATE : 0,
                totalValue: totalVal,
                nisabValue: nisabVal,
                meetsNisab: meets,
                nisabGrams: DEFAULTS.gold.nisabGrams,
                weightOwned: w,
            };
        } else if (category === 'silver') {
            const w = parseFloat(silverWeight) || 0;
            const p = parseFloat(silverPrice) || 0;
            const nisabVal = DEFAULTS.silver.nisabGrams * p;
            const totalVal = w * p;
            const meets = w >= DEFAULTS.silver.nisabGrams;
            res = {
                zakatAmount: meets ? totalVal * ZAKAT_RATE : 0,
                totalValue: totalVal,
                nisabValue: nisabVal,
                meetsNisab: meets,
                nisabGrams: DEFAULTS.silver.nisabGrams,
                weightOwned: w,
            };
        } else if (category === 'shares') {
            const val = parseFloat(shareValue) || 0;
            const nisabVal = parseFloat(shareNisab) || (DEFAULTS.silver.nisabGrams * DEFAULTS.silver.pricePerGram);
            const meets = val >= nisabVal;
            res = {
                zakatAmount: meets ? val * ZAKAT_RATE : 0,
                totalValue: val,
                nisabValue: nisabVal,
                meetsNisab: meets,
            };
        } else {
            // money
            const val = parseFloat(savings) || 0;
            const nisabVal = parseFloat(moneyNisab) || (DEFAULTS.silver.nisabGrams * DEFAULTS.silver.pricePerGram);
            const meets = val >= nisabVal;
            res = {
                zakatAmount: meets ? val * ZAKAT_RATE : 0,
                totalValue: val,
                nisabValue: nisabVal,
                meetsNisab: meets,
            };
        }

        setResult(res);
        setCalculated(true);
    }, [category, goldWeight, goldPrice, silverWeight, silverPrice, shareValue, shareNisab, savings, moneyNisab]);

    const reset = () => {
        setResult(null);
        setCalculated(false);
        setGoldWeight(''); setSilverWeight('');
        setShareValue(''); setMoneyNisab('');
        setSavings(''); setShareNisab('');
    };

    const fmt = (n: number) => `RM ${n.toLocaleString('ms-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const currentCat = CATEGORIES.find(c => c.key === category)!;

    return (
        <div className="zakat-page p-3 p-md-4">
            {/* Back Button */}
            <div className="mb-3" style={{ maxWidth: 720, margin: '0 auto' }}>
                <button
                    onClick={() => router.back()}
                    className="d-flex align-items-center gap-2 border-0 bg-transparent fw-semibold"
                    style={{ color: THEME, cursor: 'pointer', fontSize: '0.9rem' }}
                >
                    <i className="fas fa-arrow-left" /> Kembali
                </button>
            </div>

            {/* Header */}
            <div className="text-center mb-4">
                <h1 style={{ color: THEME, fontWeight: 800, fontSize: '1.8rem' }}>Kalkulator Zakat</h1>
                <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>Kadar zakat: 2.5% daripada nilai harta yang mencapai nisab</p>
            </div>

            <div style={{ maxWidth: 720, margin: '0 auto' }}>
                {/* Category Tabs */}
                <div className="d-flex gap-2 flex-wrap mb-4">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.key}
                            onClick={() => { setCategory(cat.key); reset(); }}
                            className="d-flex align-items-center gap-2 border-0 rounded-pill px-3 py-2"
                            style={{
                                backgroundColor: category === cat.key ? THEME : 'rgba(155,17,30,0.08)',
                                color: category === cat.key ? '#fff' : THEME,
                                fontWeight: 600,
                                fontSize: '0.82rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                boxShadow: category === cat.key ? `0 3px 12px rgba(155,17,30,0.3)` : 'none',
                            }}
                        >
                            <i className={cat.icon} style={{ fontSize: '0.8rem' }} />
                            {cat.labelMs}
                        </button>
                    ))}
                </div>

                {/* Calculator Card */}
                <div className="rounded-4 overflow-hidden" style={{ border: `2px solid rgba(155,17,30,0.2)`, backgroundColor: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
                    {/* Card Header */}
                    <div className="p-3 d-flex align-items-center gap-3" style={{ backgroundColor: THEME }}>
                        <div className="d-flex align-items-center justify-content-center rounded-circle" style={{ width: 44, height: 44, backgroundColor: 'rgba(255,255,255,0.15)' }}>
                            <i className={`${currentCat.icon}`} style={{ color: '#fff', fontSize: '1.1rem' }} />
                        </div>
                        <div>
                            <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.05rem' }}>{currentCat.label}</div>
                            <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem' }}>Kadar Zakat 2.5%</div>
                        </div>
                    </div>

                    <div className="p-4">
                        {/* ===== GOLD ===== */}
                        {category === 'gold' && (
                            <div className="row g-3">
                                <div className="col-12">
                                    <div className="alert mb-3 py-2 px-3" style={{ backgroundColor: 'rgba(155,17,30,0.05)', border: '1px solid rgba(155,17,30,0.15)', borderRadius: 8, fontSize: '0.82rem', color: '#666' }}>
                                        <i className="fas fa-info-circle me-2" style={{ color: THEME }} />
                                        Nisab emas: <strong>85 gram</strong>. Zakat wajib jika memiliki ≥85g selama 1 haul.
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold" style={{ fontSize: '0.85rem', color: '#555' }}>Berat Emas Dimiliki (gram)</label>
                                    <input type="number" min="0" className="form-control" placeholder="cth: 100" value={goldWeight} onChange={e => setGoldWeight(e.target.value)} style={inputStyle} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold" style={{ fontSize: '0.85rem', color: '#555' }}>Harga Semasa 1 gram (RM)</label>
                                    <input type="number" min="0" className="form-control" placeholder="cth: 380" value={goldPrice} onChange={e => setGoldPrice(e.target.value)} style={inputStyle} />
                                </div>
                            </div>
                        )}

                        {/* ===== SILVER ===== */}
                        {category === 'silver' && (
                            <div className="row g-3">
                                <div className="col-12">
                                    <div className="alert mb-3 py-2 px-3" style={{ backgroundColor: 'rgba(155,17,30,0.05)', border: '1px solid rgba(155,17,30,0.15)', borderRadius: 8, fontSize: '0.82rem', color: '#666' }}>
                                        <i className="fas fa-info-circle me-2" style={{ color: THEME }} />
                                        Nisab perak: <strong>595 gram</strong>. Zakat wajib jika memiliki ≥595g selama 1 haul.
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold" style={{ fontSize: '0.85rem', color: '#555' }}>Berat Perak Dimiliki (gram)</label>
                                    <input type="number" min="0" className="form-control" placeholder="cth: 700" value={silverWeight} onChange={e => setSilverWeight(e.target.value)} style={inputStyle} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold" style={{ fontSize: '0.85rem', color: '#555' }}>Harga Semasa 1 gram (RM)</label>
                                    <input type="number" min="0" className="form-control" placeholder="cth: 4.50" value={silverPrice} onChange={e => setSilverPrice(e.target.value)} style={inputStyle} />
                                </div>
                            </div>
                        )}

                        {/* ===== SHARES ===== */}
                        {category === 'shares' && (
                            <div className="row g-3">
                                <div className="col-12">
                                    <div className="alert mb-3 py-2 px-3" style={{ backgroundColor: 'rgba(155,17,30,0.05)', border: '1px solid rgba(155,17,30,0.15)', borderRadius: 8, fontSize: '0.82rem', color: '#666' }}>
                                        <i className="fas fa-info-circle me-2" style={{ color: THEME }} />
                                        Nisab saham bersamaan nilai nisab perak (595g × harga perak semasa). Masukkan nilai nisab semasa dalam RM.
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold" style={{ fontSize: '0.85rem', color: '#555' }}>Nilai Pasaran Saham (RM)</label>
                                    <input type="number" min="0" className="form-control" placeholder="cth: 10000" value={shareValue} onChange={e => setShareValue(e.target.value)} style={inputStyle} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold" style={{ fontSize: '0.85rem', color: '#555' }}>Nilai Nisab (RM) <span className="text-muted fw-normal">(kosong = guna 595g×RM4.50)</span></label>
                                    <input type="number" min="0" className="form-control" placeholder={`cth: ${(595 * 4.5).toFixed(2)}`} value={shareNisab} onChange={e => setShareNisab(e.target.value)} style={inputStyle} />
                                </div>
                            </div>
                        )}

                        {/* ===== MONEY ===== */}
                        {category === 'money' && (
                            <div className="row g-3">
                                <div className="col-12">
                                    <div className="alert mb-3 py-2 px-3" style={{ backgroundColor: 'rgba(155,17,30,0.05)', border: '1px solid rgba(155,17,30,0.15)', borderRadius: 8, fontSize: '0.82rem', color: '#666' }}>
                                        <i className="fas fa-info-circle me-2" style={{ color: THEME }} />
                                        Zakat wang simpanan dikenakan ke atas wang yang melebihi nisab (bersamaan 595g perak) dan telah disimpan selama 1 haul (setahun).
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold" style={{ fontSize: '0.85rem', color: '#555' }}>Jumlah Wang Simpanan (RM)</label>
                                    <input type="number" min="0" className="form-control" placeholder="cth: 20000" value={savings} onChange={e => setSavings(e.target.value)} style={inputStyle} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold" style={{ fontSize: '0.85rem', color: '#555' }}>Nilai Nisab (RM) <span className="text-muted fw-normal">(kosong = guna 595g×RM4.50)</span></label>
                                    <input type="number" min="0" className="form-control" placeholder={`cth: ${(595 * 4.5).toFixed(2)}`} value={moneyNisab} onChange={e => setMoneyNisab(e.target.value)} style={inputStyle} />
                                </div>
                            </div>
                        )}

                        {/* Calculate Button */}
                        <div className="d-flex gap-3 mt-4">
                            <button
                                onClick={calculate}
                                className="btn fw-bold px-4 py-2 rounded-pill d-flex align-items-center gap-2"
                                style={{ backgroundColor: THEME, color: '#fff', border: 'none', fontSize: '0.9rem' }}
                            >
                                <i className="fas fa-calculator" /> Kira Zakat
                            </button>
                            {calculated && (
                                <button
                                    onClick={reset}
                                    className="btn fw-bold px-4 py-2 rounded-pill d-flex align-items-center gap-2"
                                    style={{ backgroundColor: 'rgba(155,17,30,0.08)', color: THEME, border: `1px solid rgba(155,17,30,0.25)`, fontSize: '0.9rem' }}
                                >
                                    <i className="fas fa-redo" /> Set Semula
                                </button>
                            )}
                        </div>

                        {/* Result */}
                        {result && (
                            <div className="mt-4 rounded-3 overflow-hidden" style={{ border: `1.5px solid ${result.meetsNisab ? 'rgba(155,17,30,0.3)' : 'rgba(200,200,200,0.5)'}`, animation: 'slideUp 0.3s ease' }}>
                                {/* Nisab Status Banner */}
                                <div className="px-4 py-2 d-flex align-items-center gap-2" style={{ backgroundColor: result.meetsNisab ? 'rgba(155,17,30,0.08)' : 'rgba(0,0,0,0.04)' }}>
                                    <i className={`fas ${result.meetsNisab ? 'fa-check-circle' : 'fa-times-circle'}`} style={{ color: result.meetsNisab ? '#2e7d32' : '#999' }} />
                                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: result.meetsNisab ? '#2e7d32' : '#888' }}>
                                        {result.meetsNisab
                                            ? 'Harta mencapai nisab — Zakat WAJIB'
                                            : 'Harta TIDAK mencapai nisab — Zakat tidak wajib'}
                                    </span>
                                </div>

                                {/* Breakdown */}
                                <div className="px-4 py-3">
                                    <table className="w-100" style={{ fontSize: '0.88rem', borderCollapse: 'collapse' }}>
                                        <tbody>
                                            {(category === 'gold' || category === 'silver') && (
                                                <>
                                                    <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                                                        <td className="py-2 text-muted">Berat Dimiliki</td>
                                                        <td className="py-2 text-end fw-semibold">{result.weightOwned?.toFixed(2)} g</td>
                                                    </tr>
                                                    <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                                                        <td className="py-2 text-muted">Nisab</td>
                                                        <td className="py-2 text-end fw-semibold">{result.nisabGrams} g</td>
                                                    </tr>
                                                </>
                                            )}
                                            <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                                                <td className="py-2 text-muted">Jumlah Nilai Harta</td>
                                                <td className="py-2 text-end fw-semibold">{fmt(result.totalValue)}</td>
                                            </tr>
                                            <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                                                <td className="py-2 text-muted">Nilai Nisab</td>
                                                <td className="py-2 text-end fw-semibold">{fmt(result.nisabValue)}</td>
                                            </tr>
                                            <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
                                                <td className="py-2 text-muted">Kadar Zakat</td>
                                                <td className="py-2 text-end fw-semibold">2.5%</td>
                                            </tr>
                                        </tbody>
                                    </table>

                                    {/* Big Result */}
                                    <div className="text-center mt-3 py-3 rounded-3" style={{ backgroundColor: result.meetsNisab ? `rgba(155,17,30,0.06)` : '#f9f9f9' }}>
                                        <div className="text-muted mb-1" style={{ fontSize: '0.82rem' }}>Jumlah Zakat Yang Perlu Dibayar</div>
                                        <div style={{ fontSize: '2rem', fontWeight: 800, color: result.meetsNisab ? THEME : '#aaa' }}>
                                            {fmt(result.zakatAmount)}
                                        </div>
                                        {!result.meetsNisab && (
                                            <div className="text-muted mt-1" style={{ fontSize: '0.8rem' }}>Harta perlu mencapai nisab dahulu</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Info card */}
                <div className="mt-4 p-3 rounded-3" style={{ backgroundColor: 'rgba(155,17,30,0.04)', border: '1px solid rgba(155,17,30,0.12)', fontSize: '0.8rem', color: '#777' }}>
                    <i className="fas fa-exclamation-triangle me-2" style={{ color: THEME }} />
                    Pengiraan ini adalah anggaran sahaja. Sila rujuk pihak berkuasa zakat tempatan (LHDN / Majlis Agama) untuk pengiraan yang tepat.
                </div>
            </div>

            <style>{`
                .zakat-page { min-height: 100vh; }
                input:focus { border-color: rgba(155,17,30,0.5) !important; box-shadow: 0 0 0 2px rgba(155,17,30,0.1) !important; }
                @keyframes slideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </div>
    );
}

const inputStyle: React.CSSProperties = {
    border: '1.5px solid rgba(155,17,30,0.25)',
    borderRadius: 8,
    fontSize: '0.9rem',
    padding: '10px 14px',
    boxShadow: 'none',
};

