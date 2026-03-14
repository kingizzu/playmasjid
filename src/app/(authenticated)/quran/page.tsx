'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const THEME = '#9b111e';

interface Surah {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: string;
}

interface Ayah {
    numberInSurah: number;
    text: string;
    translation?: string;
    audioUrl?: string;
}

export default function QuranPage() {
    const [surahs, setSurahs] = useState<Surah[]>([]);
    const [filtered, setFiltered] = useState<Surah[]>([]);
    const [search, setSearch] = useState('');
    const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
    const [ayahs, setAyahs] = useState<Ayah[]>([]);
    const [loadingSurahs, setLoadingSurahs] = useState(true);
    const [loadingAyahs, setLoadingAyahs] = useState(false);
    const [error, setError] = useState('');
    const readerRef = useRef<HTMLDivElement>(null);
    const audioRef = useRef<HTMLAudioElement>(null);
    const [playingAyah, setPlayingAyah] = useState<number | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    // Fetch all surahs on mount
    useEffect(() => {
        setLoadingSurahs(true);
        fetch('https://api.alquran.cloud/v1/surah')
            .then(r => r.json())
            .then(data => {
                if (data.code === 200) {
                    setSurahs(data.data);
                    setFiltered(data.data);
                    // Auto-load Al-Fatihah
                    loadSurah(data.data[0]);
                } else {
                    setError('Gagal memuatkan senarai surah.');
                }
            })
            .catch(() => setError('Ralat sambungan. Sila semak internet anda.'))
            .finally(() => setLoadingSurahs(false));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Filter surahs by search
    useEffect(() => {
        const q = search.toLowerCase().trim();
        if (!q) {
            setFiltered(surahs);
        } else {
            setFiltered(
                surahs.filter(s =>
                    s.englishName.toLowerCase().includes(q) ||
                    s.englishNameTranslation.toLowerCase().includes(q) ||
                    s.number.toString().includes(q)
                )
            );
        }
    }, [search, surahs]);

    const loadSurah = async (surah: Surah) => {
        setSelectedSurah(surah);
        setLoadingAyahs(true);
        setAyahs([]);
        try {
            // Fetch Arabic + English translation + Audio in parallel
            const [arabicRes, engRes, audioRes] = await Promise.all([
                fetch(`https://api.alquran.cloud/v1/surah/${surah.number}`),
                fetch(`https://api.alquran.cloud/v1/surah/${surah.number}/en.asad`),
                fetch(`https://api.alquran.cloud/v1/surah/${surah.number}/ar.alafasy`),
            ]);
            const [arabicData, engData, audioData] = await Promise.all([arabicRes.json(), engRes.json(), audioRes.json()]);

            if (arabicData.code === 200) {
                const arabicAyahs: Ayah[] = arabicData.data.ayahs;
                const engAyahs = engData.code === 200 ? engData.data.ayahs : [];
                const audioAyahs = audioData.code === 200 ? audioData.data.ayahs : [];
                
                const merged = arabicAyahs.map((a: Ayah, i: number) => ({
                    ...a,
                    translation: engAyahs[i]?.text ?? '',
                    audioUrl: audioAyahs[i]?.audio ?? '',
                }));
                setAyahs(merged);
                
                // Reset audio state
                setPlayingAyah(null);
                setIsPlaying(false);
                if (audioRef.current) {
                    audioRef.current.pause();
                    audioRef.current.currentTime = 0;
                }

                // Scroll reader to top
                setTimeout(() => readerRef.current?.scrollTo({ top: 0, behavior: 'smooth' }), 100);
            }
        } catch {
            setError('Gagal memuatkan surah.');
        } finally {
            setLoadingAyahs(false);
        }
    };

    const togglePlayAyah = (ayahNumber: number, audioUrl?: string) => {
        if (!audioUrl || !audioRef.current) return;

        if (playingAyah === ayahNumber && isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            // If it's a new ayah, change src
            if (playingAyah !== ayahNumber) {
                audioRef.current.src = audioUrl;
                setPlayingAyah(ayahNumber);
            }
            audioRef.current.play().catch(e => console.error("Audio play failed", e));
            setIsPlaying(true);
        }
    };

    // Auto-play the next ayah when the current one ends
    const handleAudioEnded = () => {
        if (playingAyah === null) return;
        
        const currentIndex = ayahs.findIndex(a => a.numberInSurah === playingAyah);
        if (currentIndex !== -1 && currentIndex < ayahs.length - 1) {
            const nextAyah = ayahs[currentIndex + 1];
            if (nextAyah.audioUrl) {
                togglePlayAyah(nextAyah.numberInSurah, nextAyah.audioUrl);
                
                // Scroll to the next ayah element if possible
                const nextEl = document.getElementById(`ayah-${nextAyah.numberInSurah}`);
                if (nextEl && readerRef.current) {
                    nextEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else {
                setIsPlaying(false);
                setPlayingAyah(null);
            }
        } else {
            // Reached the end of the surah
            setIsPlaying(false);
            setPlayingAyah(null);
        }
    };

    const router = useRouter();

    return (
        <div className="quran-page p-3 p-md-4">
            {/* Back Button */}
            <div className="mb-3" style={{ maxWidth: 1050, margin: '0 auto' }}>
                <button
                    onClick={() => router.back()}
                    className="d-flex align-items-center gap-2 border-0 bg-transparent fw-semibold"
                    style={{ color: THEME, cursor: 'pointer', fontSize: '0.9rem' }}
                >
                    <i className="fas fa-arrow-left" />
                    Kembali
                </button>
            </div>

            {/* Page Header */}
            <div className="text-center mb-4">
                <h1 style={{ color: THEME, fontWeight: 800, fontSize: '1.8rem' }}>Al-Quran Al-Karim</h1>
                <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>Baca dan cari — 114 Surah</p>
            </div>

            {error && (
                <div className="alert alert-danger text-center mb-3">{error}</div>
            )}

            <div className="row g-3" style={{ maxWidth: 1050, margin: '0 auto' }}>
                {/* ======= LEFT PANEL: Surah List ======= */}
                <div className="col-12 col-md-4">
                    <div className="rounded-4 overflow-hidden" style={{ border: `1.5px solid rgba(155,17,30,0.2)`, backgroundColor: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
                        {/* Search Bar */}
                        <div className="p-3" style={{ borderBottom: `1px solid rgba(155,17,30,0.12)`, backgroundColor: 'rgba(155,17,30,0.04)' }}>
                            <div className="position-relative">
                                <i className="fas fa-search position-absolute" style={{ left: 12, top: '50%', transform: 'translateY(-50%)', color: THEME, fontSize: '0.85rem' }} />
                                <input
                                    type="text"
                                    className="form-control ps-4 pe-3"
                                    placeholder="Cari surah..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    style={{
                                        border: `1.5px solid rgba(155,17,30,0.3)`,
                                        borderRadius: 8,
                                        fontSize: '0.88rem',
                                        outline: 'none',
                                        boxShadow: 'none',
                                    }}
                                />
                                {search && (
                                    <button
                                        onClick={() => setSearch('')}
                                        className="position-absolute border-0 bg-transparent p-0"
                                        style={{ right: 10, top: '50%', transform: 'translateY(-50%)', color: '#aaa', cursor: 'pointer' }}
                                        aria-label="Clear search"
                                    >
                                        <i className="fas fa-times-circle" />
                                    </button>
                                )}
                            </div>
                            {search && (
                                <div className="mt-1" style={{ fontSize: '0.78rem', color: '#888' }}>
                                    {filtered.length} surah dijumpai
                                </div>
                            )}
                        </div>

                        {/* Surah List */}
                        <div style={{ maxHeight: 540, overflowY: 'auto' }}>
                            {loadingSurahs ? (
                                <div className="text-center py-5">
                                    <div className="spinner-border" style={{ color: THEME, width: '1.8rem', height: '1.8rem' }} role="status" />
                                    <div className="mt-2 text-muted" style={{ fontSize: '0.85rem' }}>Memuatkan surah...</div>
                                </div>
                            ) : filtered.length === 0 ? (
                                <div className="text-center py-5 text-muted" style={{ fontSize: '0.88rem' }}>
                                    <i className="fas fa-search-minus d-block mb-2" style={{ fontSize: '1.5rem' }} />
                                    Tiada surah dijumpai
                                </div>
                            ) : (
                                filtered.map(surah => {
                                    const isActive = selectedSurah?.number === surah.number;
                                    return (
                                        <button
                                            key={surah.number}
                                            onClick={() => loadSurah(surah)}
                                            className="w-100 border-0 text-start d-flex align-items-center gap-3 px-3 py-2"
                                            style={{
                                                backgroundColor: isActive ? `rgba(155,17,30,0.08)` : 'transparent',
                                                borderLeft: isActive ? `3px solid ${THEME}` : '3px solid transparent',
                                                cursor: 'pointer',
                                                transition: 'all 0.18s',
                                                borderBottom: '1px solid rgba(0,0,0,0.04)',
                                            }}
                                        >
                                            {/* Number badge */}
                                            <div
                                                className="d-flex align-items-center justify-content-center rounded flex-shrink-0"
                                                style={{
                                                    width: 34,
                                                    height: 34,
                                                    backgroundColor: isActive ? THEME : 'rgba(155,17,30,0.10)',
                                                    color: isActive ? '#fff' : THEME,
                                                    fontWeight: 700,
                                                    fontSize: '0.8rem',
                                                    transition: 'all 0.18s',
                                                }}
                                            >
                                                {surah.number}
                                            </div>
                                            <div className="flex-grow-1 min-w-0">
                                                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: isActive ? THEME : '#222', lineHeight: 1.2 }}>
                                                    {surah.englishName}
                                                </div>
                                                <div style={{ fontSize: '0.75rem', color: '#888', lineHeight: 1.2 }}>
                                                    {surah.englishNameTranslation} · {surah.numberOfAyahs} ayat
                                                </div>
                                            </div>
                                            <div style={{ fontSize: '0.9rem', color: '#aaa', fontFamily: 'serif' }}>
                                                {surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'}
                                            </div>
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>

                {/* ======= RIGHT PANEL: Ayah Reader ======= */}
                <div className="col-12 col-md-8">
                    <div className="rounded-4 overflow-hidden" style={{ border: `1.5px solid rgba(155,17,30,0.2)`, backgroundColor: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
                        {/* Surah Header */}
                        {selectedSurah ? (
                            <>
                                <div className="p-3 d-flex align-items-center justify-content-between" style={{ backgroundColor: THEME }}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="d-flex align-items-center justify-content-center rounded" style={{ width: 40, height: 40, backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 800, fontSize: '1rem' }}>
                                            {selectedSurah.number}
                                        </div>
                                        <div>
                                            <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.2 }}>{selectedSurah.englishName}</div>
                                            <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.8rem' }}>{selectedSurah.englishNameTranslation} · {selectedSurah.numberOfAyahs} ayat · {selectedSurah.revelationType}</div>
                                        </div>
                                    </div>
                                    <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.4rem', fontFamily: '"Traditional Arabic", serif', letterSpacing: 2 }}>
                                        {selectedSurah.name}
                                    </div>
                                </div>

                                {/* Bismillah (except At-Tawba #9) */}
                                {selectedSurah.number !== 9 && selectedSurah.number !== 1 && (
                                    <div className="text-center py-3" style={{ color: '#8a6a30', fontSize: '1.3rem', fontFamily: '"Traditional Arabic", serif', backgroundColor: 'rgba(212,182,106,0.08)', borderBottom: '1px solid rgba(212,182,106,0.2)' }}>
                                        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                                    </div>
                                )}
                                
                                {/* Global Surah Play Button */}
                                <div className="p-3 border-bottom d-flex justify-content-center align-items-center bg-light">
                                    <button 
                                        className="btn btn-sm rounded-pill px-4 fw-bold" 
                                        style={{ backgroundColor: THEME, color: 'white' }}
                                        onClick={() => {
                                            if (ayahs.length > 0) {
                                                togglePlayAyah(ayahs[0].numberInSurah, ayahs[0].audioUrl);
                                            }
                                        }}
                                        disabled={loadingAyahs || ayahs.length === 0}
                                    >
                                        <i className={`fas fa-${isPlaying && playingAyah !== null ? 'pause' : 'play'} me-2`}></i>
                                        {isPlaying && playingAyah !== null ? 'Jeda Bacaan' : 'Mula Bacaan Surah'}
                                    </button>
                                </div>

                                {/* Ayahs */}
                                <div ref={readerRef} style={{ maxHeight: 520, overflowY: 'auto', padding: '0 1rem' }}>
                                    {loadingAyahs ? (
                                        <div className="text-center py-5">
                                            <div className="spinner-border" style={{ color: THEME, width: '2rem', height: '2rem' }} role="status" />
                                            <div className="mt-2 text-muted">Memuatkan ayat...</div>
                                        </div>
                                    ) : (
                                        ayahs.map(ayah => {
                                            const isAyahActive = playingAyah === ayah.numberInSurah;
                                            return (
                                            <div id={`ayah-${ayah.numberInSurah}`} key={ayah.numberInSurah} className="py-3 px-2 rounded" style={{ 
                                                borderBottom: '1px solid rgba(0,0,0,0.06)',
                                                backgroundColor: isAyahActive ? 'rgba(155,17,30,0.05)' : 'transparent',
                                                transition: 'background-color 0.3s ease'
                                            }}>
                                                {/* Ayah header */}
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <div className="d-flex align-items-center gap-2">
                                                        <div className="d-flex align-items-center justify-content-center rounded-circle" style={{ width: 28, height: 28, backgroundColor: isAyahActive ? THEME : 'rgba(155,17,30,0.1)', color: isAyahActive ? 'white' : THEME, fontSize: '0.75rem', fontWeight: 700, flexShrink: 0 }}>
                                                            {ayah.numberInSurah}
                                                        </div>
                                                        {ayah.audioUrl && (
                                                            <button 
                                                                onClick={() => togglePlayAyah(ayah.numberInSurah, ayah.audioUrl)}
                                                                className="btn btn-sm btn-link text-decoration-none p-0"
                                                                style={{ color: THEME }}
                                                            >
                                                                <i className={`fas fa-${isAyahActive && isPlaying ? 'pause-circle' : 'play-circle'} fs-5`}></i>
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                                {/* Arabic text */}
                                                <div className="text-end mb-3" dir="rtl" style={{ fontSize: '1.65rem', lineHeight: 2.2, fontFamily: '"Traditional Arabic", "Scheherazade New", serif', color: isAyahActive ? THEME : '#1a1a1a' }}>
                                                    {ayah.text}
                                                </div>
                                                {/* Translation */}
                                                {ayah.translation && (
                                                    <div style={{ fontSize: '0.9rem', color: '#666', fontStyle: 'italic', lineHeight: 1.6 }}>
                                                        {ayah.translation}
                                                    </div>
                                                )}
                                            </div>
                                        )})
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="d-flex flex-column align-items-center justify-content-center py-5" style={{ minHeight: 300 }}>
                                <i className="fas fa-book-open mb-3" style={{ fontSize: '3rem', color: 'rgba(155,17,30,0.2)' }} />
                                <p className="text-muted">Pilih surah dari senarai untuk mula membaca</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Hidden Audio Player */}
            <audio 
                ref={audioRef}
                onEnded={handleAudioEnded}
                onPause={() => setIsPlaying(false)}
                onPlay={() => setIsPlaying(true)}
                preload="none"
            />

            <style>{`
                .quran-page { min-height: 100vh; }
                input:focus { border-color: rgba(155,17,30,0.5) !important; box-shadow: 0 0 0 2px rgba(155,17,30,0.12) !important; }
                ::-webkit-scrollbar { width: 5px; }
                ::-webkit-scrollbar-track { background: #f5f5f5; }
                ::-webkit-scrollbar-thumb { background: rgba(155,17,30,0.3); border-radius: 4px; }
            `}</style>
        </div>
    );
}

