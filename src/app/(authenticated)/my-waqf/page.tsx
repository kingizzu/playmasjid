'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

type ContributionFrequency = 'sekali' | 'mingguan' | 'bulanan' | 'tahunan';

type WaqfCategory = {
    id: number;
    name: string;
    icon: string;
    description: string;
    longDescription: string;
    goalAmount: number;
    baseTotal: number;
    suggestedAmount: number;
    theme: {
        accent: string;
        soft: string;
    };
};

type Contribution = {
    id: string;
    amount: number;
    method: PaymentMethod;
    note: string;
    frequency: ContributionFrequency;
    createdAt: string;
};

type PlanState = {
    amount: string;
    frequency: ContributionFrequency;
    method: PaymentMethod;
    note: string;
};

type PaymentMethod = 'bank_transfer' | 'credit_card' | 'online_banking' | 'e_wallet';

const frequencyLabel: Record<ContributionFrequency, string> = {
    sekali: 'Sekali',
    mingguan: 'Mingguan',
    bulanan: 'Bulanan',
    tahunan: 'Tahunan',
};

const paymentLabel: Record<PaymentMethod, string> = {
    bank_transfer: 'Bank Transfer',
    online_banking: 'Online Banking',
    credit_card: 'Kad Kredit',
    e_wallet: 'E-Wallet',
};

const waqfCategories: WaqfCategory[] = [
    {
        id: 1,
        name: 'Quranic Waqf',
        icon: 'fas fa-quran',
        description: 'Sokong pendidikan dan pengagihan Al-Quran.',
        longDescription: 'Waqf Al-Quran menyokong pendidikan, pengajaran, dan pengagihan Al-Quran kepada komuniti. Sumbangan digunakan untuk kelas tahfiz, guru Al-Quran, percetakan mushaf, serta pembangunan sumber digital yang berkualiti.',
        goalAmount: 50000,
        baseTotal: 25750,
        suggestedAmount: 50,
        theme: { accent: '#9b111e', soft: 'rgba(155, 17, 30, 0.08)' },
    },
    {
        id: 2,
        name: 'Infrastructure Waqf',
        icon: 'fas fa-building',
        description: 'Dana pembinaan dan penyelenggaraan masjid.',
        longDescription: 'Waqf Infrastruktur menumpukan pembinaan, penyelenggaraan, dan naik taraf kemudahan masjid serta pusat komuniti. Dana ini memastikan ruang ibadah, pendidikan, dan aktiviti sosial sentiasa selesa dan selamat.',
        goalAmount: 120000,
        baseTotal: 64200,
        suggestedAmount: 100,
        theme: { accent: '#1a6b3c', soft: 'rgba(26, 107, 60, 0.08)' },
    },
    {
        id: 3,
        name: 'Social Welfare Waqf',
        icon: 'fas fa-hands-helping',
        description: 'Bantu kebajikan keluarga memerlukan.',
        longDescription: 'Waqf Kebajikan Sosial memberi bantuan makanan, rawatan, dan sokongan kewangan kepada keluarga memerlukan, anak yatim, dan warga emas. Ia mencerminkan nilai rahmah dan keprihatinan dalam Islam.',
        goalAmount: 75000,
        baseTotal: 40250,
        suggestedAmount: 40,
        theme: { accent: '#b07d2b', soft: 'rgba(176, 125, 43, 0.1)' },
    },
    {
        id: 4,
        name: 'Books Islamic Waqf',
        icon: 'fas fa-book',
        description: 'Perkasa ilmu melalui buku dan perpustakaan.',
        longDescription: 'Waqf Buku Islamik menyokong pembelian, penerbitan, dan pengagihan buku Islamik serta pembangunan perpustakaan. Ia membantu memelihara ilmu dan memperluas akses kepada rujukan berkualiti.',
        goalAmount: 30000,
        baseTotal: 12800,
        suggestedAmount: 30,
        theme: { accent: '#3b5bdb', soft: 'rgba(59, 91, 219, 0.1)' },
    },
];

const planStorageKey = 'playmasjid_waqf_plans';
const contributionStorageKey = 'playmasjid_waqf_contributions';

const quickAmounts = [20, 50, 100, 200];

const formatMoney = (value: number) =>
    new Intl.NumberFormat('ms-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

const formatShortDate = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });

const getAnnualEquivalent = (amount: number, frequency: ContributionFrequency) => {
    if (!amount || amount <= 0) return 0;
    if (frequency === 'mingguan') return amount * 52;
    if (frequency === 'bulanan') return amount * 12;
    if (frequency === 'tahunan') return amount;
    return amount;
};

const getDefaultPlans = () =>
    Object.fromEntries(
        waqfCategories.map(category => [
            category.id,
            {
                amount: String(category.suggestedAmount),
                frequency: 'bulanan' as ContributionFrequency,
                method: 'online_banking' as PaymentMethod,
                note: '',
            },
        ])
    ) as Record<number, PlanState>;

export default function MyWaqfPage() {
    const router = useRouter();
    const detailsRef = useRef<HTMLDivElement | null>(null);
    const [selectedId, setSelectedId] = useState<number>(waqfCategories[0].id);
    const [plans, setPlans] = useState<Record<number, PlanState>>(getDefaultPlans());
    const [contributions, setContributions] = useState<Record<number, Contribution[]>>({});
    const [notice, setNotice] = useState<{ message: string; tone: 'success' | 'error' | 'info' } | null>(null);

    const selectedCategory = waqfCategories.find(category => category.id === selectedId) ?? waqfCategories[0];
    const fallbackPlan = getDefaultPlans()[selectedId];

    useEffect(() => {
        const storedPlans = localStorage.getItem(planStorageKey);
        const storedContributions = localStorage.getItem(contributionStorageKey);

        if (storedPlans) {
            try {
                setPlans(JSON.parse(storedPlans));
            } catch {
                setPlans(getDefaultPlans());
            }
        }

        if (storedContributions) {
            try {
                setContributions(JSON.parse(storedContributions));
            } catch {
                setContributions({});
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(planStorageKey, JSON.stringify(plans));
    }, [plans]);

    useEffect(() => {
        localStorage.setItem(contributionStorageKey, JSON.stringify(contributions));
    }, [contributions]);

    useEffect(() => {
        if (!notice) return;
        const timer = setTimeout(() => setNotice(null), 4000);
        return () => clearTimeout(timer);
    }, [notice]);

    useEffect(() => {
        setNotice(null);
    }, [selectedId]);

    const categoryContributions = contributions[selectedId] ?? [];

    const categoryUserTotal = useMemo(
        () => categoryContributions.reduce((sum, item) => sum + item.amount, 0),
        [categoryContributions]
    );

    const overallUserTotal = useMemo(
        () =>
            Object.values(contributions)
                .flat()
                .reduce((sum, item) => sum + item.amount, 0),
        [contributions]
    );

    const lastContributionDate = useMemo(() => {
        const all = Object.values(contributions).flat();
        if (all.length === 0) return null;
        const latest = [...all].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))[0];
        return formatShortDate(latest.createdAt);
    }, [contributions]);

    const activeWaqfCount = useMemo(() => {
        return waqfCategories.filter(category => (contributions[category.id] ?? []).length > 0).length;
    }, [contributions]);

    const plan = plans[selectedId] ?? fallbackPlan;
    const planAmount = parseFloat(plan?.amount ?? '0') || 0;
    const estimatedYearly = getAnnualEquivalent(planAmount, plan?.frequency ?? 'bulanan');

    const totalCommunity = selectedCategory.baseTotal + categoryUserTotal;
    const progress = Math.min((totalCommunity / selectedCategory.goalAmount) * 100, 100);

    const handleSelectCategory = (id: number) => {
        setSelectedId(id);
        setTimeout(() => {
            detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
    };

    const updatePlanField = (field: keyof PlanState, value: string) => {
        setPlans(prev => {
            const current = prev[selectedId] ?? fallbackPlan;
            return {
                ...prev,
                [selectedId]: {
                    ...current,
                    [field]: value,
                },
            };
        });
    };

    const handleQuickAmount = (amount: number) => {
        updatePlanField('amount', String(amount));
    };

    const handleContribute = (event: React.FormEvent) => {
        event.preventDefault();
        const amount = parseFloat(plan.amount);

        if (!amount || amount <= 0) {
            setNotice({ message: 'Sila masukkan jumlah sumbangan yang sah.', tone: 'error' });
            return;
        }

        if (!plan.method) {
            setNotice({ message: 'Sila pilih kaedah pembayaran.', tone: 'error' });
            return;
        }

        const newContribution: Contribution = {
            id: `${Date.now()}-${selectedId}`,
            amount,
            method: plan.method,
            note: plan.note.trim(),
            frequency: plan.frequency,
            createdAt: new Date().toISOString(),
        };

        setContributions(prev => ({
            ...prev,
            [selectedId]: [newContribution, ...(prev[selectedId] ?? [])],
        }));

        setNotice({ message: 'Alhamdulillah, rekod sumbangan telah disimpan.', tone: 'success' });
        setPlans(prev => ({
            ...prev,
            [selectedId]: {
                ...(prev[selectedId] ?? fallbackPlan),
                note: '',
            },
        }));
    };

    const handleSavePlan = () => {
        setNotice({ message: 'Pelan waqf anda telah dikemaskini.', tone: 'info' });
    };

    return (
        <div className="waqf-page p-4">
            <div className="mb-3 mx-auto" style={{ maxWidth: '1050px' }}>
                <button
                    onClick={() => router.back()}
                    className="d-flex align-items-center gap-2 border-0 bg-transparent fw-semibold hover-opacity"
                    style={{ color: '#9b111e', cursor: 'pointer', fontSize: '0.9rem' }}
                >
                    <i className="fas fa-arrow-left" /> Kembali
                </button>
            </div>

            <div className="waqf-hero mx-auto" style={{ maxWidth: '1050px' }}>
                <div>
                    <h1 className="page-title mb-2">Waqf Saya</h1>
                    <p className="text-muted small mb-0">Urus dan jejak sumbangan waqf dengan lebih teratur.</p>
                </div>
                <div className="waqf-hero-actions">
                    <div className="hero-pill">
                        <i className="fas fa-shield-halved"></i>
                        <span>Patuh Syariah</span>
                    </div>
                    <div className="hero-pill">
                        <i className="fas fa-receipt"></i>
                        <span>Resit Digital</span>
                    </div>
                    <div className="hero-pill">
                        <i className="fas fa-chart-line"></i>
                        <span>Kemaskini Projek</span>
                    </div>
                </div>
            </div>

            <div className="waqf-stats mx-auto" style={{ maxWidth: '1050px' }}>
                <div className="stat-card">
                    <div className="stat-title">Jumlah Sumbangan Anda</div>
                    <div className="stat-value">RM {formatMoney(overallUserTotal)}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-title">Waqf Aktif</div>
                    <div className="stat-value">{activeWaqfCount || 0} Kategori</div>
                </div>
                <div className="stat-card">
                    <div className="stat-title">Sumbangan Terakhir</div>
                    <div className="stat-value">{lastContributionDate ?? 'Belum ada'}</div>
                </div>
            </div>

            <div className="waqf-body mx-auto" style={{ maxWidth: '1050px' }}>
                <div className="waqf-categories">
                    {waqfCategories.map(category => {
                        const isActive = category.id === selectedId;
                        const categoryTotal = (contributions[category.id] ?? []).reduce((sum, item) => sum + item.amount, 0);
                        return (
                            <div
                                key={category.id}
                                className={`waqf-category-card ${isActive ? 'active' : ''}`}
                                style={{ borderColor: isActive ? category.theme.accent : 'rgba(0,0,0,0.05)' }}
                            >
                                <div className="waqf-card-header" style={{ backgroundColor: category.theme.soft }}>
                                    <div className="waqf-icon" style={{ color: category.theme.accent }}>
                                        <i className={category.icon}></i>
                                    </div>
                                    <div>
                                        <div className="waqf-name">{category.name}</div>
                                        <div className="waqf-description">{category.description}</div>
                                    </div>
                                </div>
                                <div className="waqf-card-body">
                                    <div className="waqf-card-metric">
                                        <span>Jumlah Anda</span>
                                        <strong>RM {formatMoney(categoryTotal)}</strong>
                                    </div>
                                    <div className="waqf-card-metric">
                                        <span>Target</span>
                                        <strong>RM {formatMoney(category.goalAmount)}</strong>
                                    </div>
                                    <button
                                        className="btn btn-sm btn-dark w-100 mt-3"
                                        onClick={() => handleSelectCategory(category.id)}
                                    >
                                        Urus Waqf
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="waqf-details" ref={detailsRef}>
                    <div className="waqf-details-card">
                        <div className="waqf-details-header" style={{ borderColor: selectedCategory.theme.accent }}>
                            <div>
                                <h2 className="mb-1">{selectedCategory.name}</h2>
                                <p className="text-muted small mb-0">{selectedCategory.longDescription}</p>
                            </div>
                            <div className="status-badge" style={{ backgroundColor: selectedCategory.theme.soft, color: selectedCategory.theme.accent }}>
                                Terbuka
                            </div>
                        </div>

                        <div className="waqf-details-grid">
                            <div className="detail-stat">
                                <span>Jumlah Keseluruhan</span>
                                <strong>RM {formatMoney(totalCommunity)}</strong>
                            </div>
                            <div className="detail-stat">
                                <span>Jumlah Anda</span>
                                <strong>RM {formatMoney(categoryUserTotal)}</strong>
                            </div>
                            <div className="detail-stat">
                                <span>Sasaran Projek</span>
                                <strong>RM {formatMoney(selectedCategory.goalAmount)}</strong>
                            </div>
                        </div>

                        <div className="progress-wrap">
                            <div className="progress-label">
                                <span>Progress Projek</span>
                                <span>{progress.toFixed(1)}%</span>
                            </div>
                            <div className="progress">
                                <div className="progress-bar" style={{ width: `${progress}%`, backgroundColor: selectedCategory.theme.accent }}></div>
                            </div>
                        </div>

                        <form className="waqf-form" onSubmit={handleContribute}>
                            <div className="form-section-title">Rancang Sumbangan</div>
                            <div className="waqf-form-row">
                                <div className="flex-fill">
                                    <label className="form-label small fw-semibold">Jumlah (RM)</label>
                                    <div className="input-group input-group-sm">
                                        <span className="input-group-text">RM</span>
                                        <input
                                            type="number"
                                            className="form-control"
                                            min="1"
                                            step="1"
                                            value={plan.amount}
                                            onChange={e => updatePlanField('amount', e.target.value)}
                                        />
                                    </div>
                                    <div className="quick-amounts">
                                        {quickAmounts.map(amount => (
                                            <button
                                                key={amount}
                                                type="button"
                                                className="quick-amount"
                                                onClick={() => handleQuickAmount(amount)}
                                            >
                                                RM {amount}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="form-label small fw-semibold">Kekerapan</label>
                                    <select
                                        className="form-select form-select-sm"
                                        value={plan.frequency}
                                        onChange={e => updatePlanField('frequency', e.target.value)}
                                    >
                                        {(Object.keys(frequencyLabel) as ContributionFrequency[]).map(freq => (
                                            <option key={freq} value={freq}>
                                                {frequencyLabel[freq]}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="estimate-box">
                                        Anggaran setahun: <strong>RM {formatMoney(estimatedYearly)}</strong>
                                    </div>
                                </div>
                            </div>

                            <div className="waqf-form-row">
                                <div className="flex-fill">
                                    <label className="form-label small fw-semibold">Kaedah Pembayaran</label>
                                    <select
                                        className="form-select form-select-sm"
                                        value={plan.method}
                                        onChange={e => updatePlanField('method', e.target.value)}
                                    >
                                        {(Object.entries(paymentLabel) as [PaymentMethod, string][]).map(([value, label]) => (
                                            <option key={value} value={value}>
                                                {label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="flex-fill">
                                    <label className="form-label small fw-semibold">Nota (Opsyenal)</label>
                                    <input
                                        type="text"
                                        className="form-control form-control-sm"
                                        placeholder="Contoh: untuk ibu bapa"
                                        value={plan.note}
                                        onChange={e => updatePlanField('note', e.target.value)}
                                    />
                                </div>
                            </div>

                            {notice && (
                                <div
                                    className={`alert ${
                                        notice.tone === 'error'
                                            ? 'alert-danger'
                                            : notice.tone === 'success'
                                                ? 'alert-success'
                                                : 'alert-warning'
                                    } py-2 px-3 mb-0`}
                                >
                                    {notice.message}
                                </div>
                            )}

                            <div className="form-actions">
                                <button type="button" className="btn btn-outline-dark" onClick={handleSavePlan}>
                                    Simpan Pelan
                                </button>
                                <button type="submit" className="btn btn-warning text-white">
                                    Sumbang Sekarang
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="waqf-details-card">
                        <div className="form-section-title">Aktiviti Terkini</div>
                        <div className="activity-list">
                            {categoryContributions.length === 0 ? (
                                <div className="text-muted small">Belum ada rekod sumbangan untuk kategori ini.</div>
                            ) : (
                                categoryContributions.slice(0, 5).map(activity => (
                                    <div key={activity.id} className="activity-item">
                                        <div className="activity-date">{formatShortDate(activity.createdAt)}</div>
                                        <div>
                                            <div className="activity-title">Sumbangan {frequencyLabel[activity.frequency]}</div>
                                            <div className="activity-description">
                                                RM {formatMoney(activity.amount)} melalui {paymentLabel[activity.method]}
                                                {activity.note ? ` - ${activity.note}` : ''}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .waqf-page {
                    min-height: 100vh;
                }
                .page-title {
                    color: #9b111e;
                    font-weight: 700;
                }
                .waqf-hero {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                    flex-wrap: wrap;
                    margin-bottom: 20px;
                }
                .waqf-hero-actions {
                    display: flex;
                    gap: 10px;
                    flex-wrap: wrap;
                }
                .hero-pill {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    background: rgba(155, 17, 30, 0.08);
                    color: #9b111e;
                    padding: 6px 12px;
                    border-radius: 999px;
                    font-size: 0.75rem;
                    font-weight: 600;
                }
                .waqf-stats {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                    gap: 16px;
                    margin-bottom: 24px;
                }
                .stat-card {
                    background: white;
                    border-radius: 16px;
                    padding: 18px;
                    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.05);
                    border: 1px solid rgba(0, 0, 0, 0.04);
                }
                .stat-title {
                    font-size: 0.75rem;
                    color: #777;
                    margin-bottom: 6px;
                }
                .stat-value {
                    font-size: 1.2rem;
                    font-weight: 700;
                    color: #1a1a1a;
                }
                .waqf-body {
                    display: grid;
                    grid-template-columns: 320px 1fr;
                    gap: 20px;
                    align-items: start;
                }
                .waqf-categories {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }
                .waqf-category-card {
                    background: white;
                    border-radius: 18px;
                    border: 2px solid rgba(0, 0, 0, 0.05);
                    overflow: hidden;
                    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
                }
                .waqf-category-card.active {
                    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
                }
                .waqf-card-header {
                    display: flex;
                    gap: 12px;
                    padding: 16px;
                }
                .waqf-icon {
                    width: 42px;
                    height: 42px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: white;
                    box-shadow: inset 0 0 0 1px rgba(0,0,0,0.05);
                }
                .waqf-icon i {
                    font-size: 1.1rem;
                }
                .waqf-name {
                    font-weight: 700;
                    font-size: 0.95rem;
                    margin-bottom: 4px;
                }
                .waqf-description {
                    font-size: 0.75rem;
                    color: #666;
                }
                .waqf-card-body {
                    padding: 16px;
                }
                .waqf-card-metric {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.78rem;
                    color: #555;
                    margin-bottom: 8px;
                }
                .waqf-card-metric strong {
                    color: #1a1a1a;
                }
                .waqf-details {
                    display: flex;
                    flex-direction: column;
                    gap: 18px;
                }
                .waqf-details-card {
                    background: white;
                    border-radius: 20px;
                    padding: 22px;
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
                    border: 1px solid rgba(0, 0, 0, 0.04);
                }
                .waqf-details-header {
                    display: flex;
                    gap: 16px;
                    justify-content: space-between;
                    border-bottom: 1px solid rgba(0,0,0,0.05);
                    padding-bottom: 16px;
                    margin-bottom: 16px;
                    border-left: 4px solid;
                    padding-left: 16px;
                }
                .status-badge {
                    padding: 6px 12px;
                    border-radius: 999px;
                    font-size: 0.7rem;
                    font-weight: 700;
                    height: fit-content;
                }
                .waqf-details-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
                    gap: 12px;
                    margin-bottom: 16px;
                }
                .detail-stat {
                    background: #f9f9f9;
                    border-radius: 12px;
                    padding: 12px;
                }
                .detail-stat span {
                    display: block;
                    font-size: 0.75rem;
                    color: #777;
                    margin-bottom: 4px;
                }
                .detail-stat strong {
                    font-size: 1rem;
                }
                .progress-wrap {
                    margin-bottom: 18px;
                }
                .progress-label {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.78rem;
                    color: #666;
                    margin-bottom: 6px;
                }
                .progress {
                    height: 10px;
                    border-radius: 999px;
                    background: rgba(0,0,0,0.06);
                    overflow: hidden;
                }
                .progress-bar {
                    height: 100%;
                    border-radius: 999px;
                }
                .waqf-form {
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                }
                .waqf-form-row {
                    display: flex;
                    gap: 16px;
                    flex-wrap: wrap;
                }
                .form-section-title {
                    font-weight: 700;
                    color: #9b111e;
                    margin-bottom: 8px;
                }
                .quick-amounts {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                    margin-top: 10px;
                }
                .quick-amount {
                    border: 1px solid rgba(0,0,0,0.08);
                    background: #fff;
                    border-radius: 999px;
                    padding: 4px 10px;
                    font-size: 0.7rem;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .quick-amount:hover {
                    background: rgba(155,17,30,0.08);
                    border-color: rgba(155,17,30,0.3);
                }
                .estimate-box {
                    margin-top: 8px;
                    font-size: 0.75rem;
                    color: #555;
                    background: rgba(0,0,0,0.04);
                    padding: 6px 10px;
                    border-radius: 8px;
                }
                .form-actions {
                    display: flex;
                    gap: 10px;
                    justify-content: flex-end;
                }
                .activity-list {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .activity-item {
                    display: flex;
                    gap: 14px;
                    border-bottom: 1px solid rgba(0,0,0,0.05);
                    padding-bottom: 10px;
                }
                .activity-item:last-child {
                    border-bottom: none;
                }
                .activity-date {
                    min-width: 90px;
                    color: #777;
                    font-size: 0.8rem;
                }
                .activity-title {
                    font-weight: 600;
                    font-size: 0.85rem;
                }
                .activity-description {
                    font-size: 0.8rem;
                    color: #555;
                }
                .flex-fill {
                    flex: 1;
                }
                @media (max-width: 992px) {
                    .waqf-body {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
}
