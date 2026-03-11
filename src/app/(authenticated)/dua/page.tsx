'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';

const THEME = '#9b111e';

interface Dua {
    id: number;
    name: string;
    nameAr: string;
    category: string;
    arabic: string;
    transliteration: string;
    meaning: string;
    source: string;
}

const duas: Dua[] = [
    {
        id: 1,
        name: 'Doa Sebelum Tidur',
        nameAr: 'دعاء قبل النوم',
        category: 'Harian',
        arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        transliteration: 'Bismika Allahumma amutu wa ahya',
        meaning: 'Dengan nama-Mu ya Allah, aku mati (tidur) dan aku hidup (bangun).',
        source: 'Sahih Bukhari',
    },
    {
        id: 2,
        name: 'Doa Selepas Bangun Tidur',
        nameAr: 'دعاء الاستيقاظ',
        category: 'Harian',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        transliteration: 'Alhamdu lillahil-ladhi ahyana ba\'da ma amatana wa ilayhin-nushur',
        meaning: 'Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami, dan kepada-Nya kami dibangkitkan.',
        source: 'Sahih Bukhari',
    },
    {
        id: 3,
        name: 'Doa Sebelum Makan',
        nameAr: 'دعاء قبل الطعام',
        category: 'Harian',
        arabic: 'بِسْمِ اللَّهِ',
        transliteration: 'Bismillah',
        meaning: 'Dengan nama Allah.',
        source: 'Sahih Bukhari & Muslim',
    },
    {
        id: 4,
        name: 'Doa Selepas Makan',
        nameAr: 'دعاء بعد الطعام',
        category: 'Harian',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
        transliteration: 'Alhamdu lillahil-ladhi at\'amana wa saqana wa ja\'alana muslimin',
        meaning: 'Segala puji bagi Allah yang telah memberi kami makan, memberi kami minum, dan menjadikan kami orang-orang Islam.',
        source: 'Abu Dawud & Tirmidzi',
    },
    {
        id: 5,
        name: 'Doa Ketika Berwudhu',
        nameAr: 'دعاء الوضوء',
        category: 'Solat',
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
        transliteration: 'Bismillahir-rahmanir-rahim',
        meaning: 'Dengan nama Allah Yang Maha Pemurah lagi Maha Penyayang.',
        source: 'Abu Dawud',
    },
    {
        id: 6,
        name: 'Doa Selepas Wudhu',
        nameAr: 'دعاء بعد الوضوء',
        category: 'Solat',
        arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        transliteration: 'Ash-hadu an la ilaha illallahu wahdahu la sharika lahu wa ash-hadu anna Muhammadan abduhu wa rasuluh',
        meaning: 'Aku bersaksi bahawa tiada Tuhan selain Allah yang Esa, tiada sekutu bagi-Nya, dan aku bersaksi bahawa Muhammad adalah hamba dan rasul-Nya.',
        source: 'Sahih Muslim',
    },
    {
        id: 7,
        name: 'Doa Masuk Masjid',
        nameAr: 'دعاء دخول المسجد',
        category: 'Solat',
        arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
        transliteration: 'Allahumm-aftah li abwaba rahmatik',
        meaning: 'Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.',
        source: 'Sahih Muslim',
    },
    {
        id: 8,
        name: 'Doa Keluar Masjid',
        nameAr: 'دعاء الخروج من المسجد',
        category: 'Solat',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
        transliteration: 'Allahumma inni as\'aluka min fadlik',
        meaning: 'Ya Allah, aku memohon kepada-Mu dari kurnia-Mu.',
        source: 'Sahih Muslim',
    },
    {
        id: 9,
        name: 'Doa Ketika Hujan',
        nameAr: 'دعاء نزول المطر',
        category: 'Alam',
        arabic: 'اللَّهُمَّ صَيِّبًا نَافِعًا',
        transliteration: 'Allahumma sayyiban nafi\'a',
        meaning: 'Ya Allah, turunkanlah hujan yang memberi manfaat.',
        source: 'Sahih Bukhari',
    },
    {
        id: 10,
        name: 'Doa Ketika Musafir',
        nameAr: 'دعاء السفر',
        category: 'Musafir',
        arabic: 'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
        transliteration: 'Allahu Akbar, Allahu Akbar, Allahu Akbar, Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin wa inna ila rabbina lamunqalibun',
        meaning: 'Allah Maha Besar (3x). Maha Suci Allah yang telah menundukkan ini untuk kami sedangkan kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami.',
        source: 'Sahih Muslim',
    },
    {
        id: 11,
        name: 'Doa Pagi (Perlindungan)',
        nameAr: 'دعاء الصباح',
        category: 'Pagi & Petang',
        arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
        transliteration: 'Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namutu wa ilaykan-nushur',
        meaning: 'Ya Allah, dengan (izin)-Mu kami memasuki waktu pagi, dengan (izin)-Mu kami memasuki waktu petang, dengan (izin)-Mu kami hidup, dengan (izin)-Mu kami mati, dan kepada-Mu (kami akan) dibangkitkan.',
        source: 'Abu Dawud & Tirmidzi',
    },
    {
        id: 12,
        name: 'Doa Petang (Perlindungan)',
        nameAr: 'دعاء المساء',
        category: 'Pagi & Petang',
        arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        transliteration: 'Amsayna wa amsal-mulku lillahi wal-hamdu lillahi la ilaha illallahu wahdahu la sharika lah',
        meaning: 'Kami memasuki waktu petang, dan segala kekuasaan milik Allah. Segala puji bagi Allah, tiada Tuhan selain Allah Yang Esa, tiada sekutu bagi-Nya.',
        source: 'Sahih Muslim',
    },
];

const CATEGORIES = ['Semua', 'Harian', 'Solat', 'Alam', 'Musafir', 'Pagi & Petang'];

const CATEGORY_ICONS: Record<string, string> = {
    'Semua': 'fas fa-th-large',
    'Harian': 'fas fa-sun',
    'Solat': 'fas fa-pray',
    'Alam': 'fas fa-cloud-rain',
    'Musafir': 'fas fa-plane',
    'Pagi & Petang': 'fas fa-moon',
};

export default function DuaPage() {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [openId, setOpenId] = useState<number | null>(null);

    const filtered = useMemo(() => {
        const q = search.toLowerCase().trim();
        return duas.filter(d => {
            const matchCat = activeCategory === 'Semua' || d.category === activeCategory;
            const matchSearch = !q || d.name.toLowerCase().includes(q) || d.meaning.toLowerCase().includes(q) || d.category.toLowerCase().includes(q);
            return matchCat && matchSearch;
        });
    }, [search, activeCategory]);

    const toggle = (id: number) => setOpenId(prev => (prev === id ? null : id));

    return (
        <div className="dua-page p-3 p-md-4">
            {/* Back Button */}
            <div className="mb-3" style={{ maxWidth: 820, margin: '0 auto' }}>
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
                <h1 style={{ color: THEME, fontWeight: 800, fontSize: '1.8rem' }}>Doa-Doa Harian</h1>
                <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>Koleksi doa-doa yang sahih dari Al-Quran dan Sunnah</p>
            </div>

            <div style={{ maxWidth: 820, margin: '0 auto' }}>
                {/* Search */}
                <div className="position-relative mb-3">
                    <i className="fas fa-search position-absolute" style={{ left: 14, top: '50%', transform: 'translateY(-50%)', color: THEME, fontSize: '0.85rem' }} />
                    <input
                        type="text"
                        className="form-control ps-4 pe-4"
                        placeholder="Cari doa..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ border: `1.5px solid rgba(155,17,30,0.25)`, borderRadius: 10, fontSize: '0.9rem', boxShadow: 'none' }}
                    />
                    {search && (
                        <button onClick={() => setSearch('')} className="position-absolute border-0 bg-transparent p-0" style={{ right: 12, top: '50%', transform: 'translateY(-50%)', color: '#aaa', cursor: 'pointer' }}>
                            <i className="fas fa-times-circle" />
                        </button>
                    )}
                </div>

                {/* Category Tabs */}
                <div className="d-flex gap-2 flex-wrap mb-4">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className="d-flex align-items-center gap-1 border-0 rounded-pill px-3 py-1"
                            style={{
                                backgroundColor: activeCategory === cat ? THEME : 'rgba(155,17,30,0.08)',
                                color: activeCategory === cat ? '#fff' : THEME,
                                fontWeight: 600,
                                fontSize: '0.8rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                        >
                            <i className={`${CATEGORY_ICONS[cat]}`} style={{ fontSize: '0.75rem' }} />
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Result count */}
                <div className="mb-3" style={{ fontSize: '0.82rem', color: '#888' }}>
                    {filtered.length} doa dijumpai
                </div>

                {/* Dua Cards */}
                {filtered.length === 0 ? (
                    <div className="text-center py-5 text-muted">
                        <i className="fas fa-search-minus d-block mb-2" style={{ fontSize: '2rem' }} />
                        Tiada doa dijumpai
                    </div>
                ) : (
                    <div className="d-flex flex-column gap-3">
                        {filtered.map(dua => {
                            const isOpen = openId === dua.id;
                            return (
                                <div
                                    key={dua.id}
                                    className="rounded-4 overflow-hidden"
                                    style={{
                                        border: `2px solid ${isOpen ? THEME : 'rgba(155,17,30,0.18)'}`,
                                        backgroundColor: '#fff',
                                        boxShadow: isOpen ? `0 4px 20px rgba(155,17,30,0.12)` : '0 2px 8px rgba(0,0,0,0.05)',
                                        transition: 'border-color 0.25s, box-shadow 0.25s',
                                    }}
                                >
                                    {/* Card Header */}
                                    <button
                                        onClick={() => toggle(dua.id)}
                                        className="w-100 d-flex align-items-center justify-content-between p-3 border-0"
                                        style={{
                                            backgroundColor: isOpen ? 'rgba(155,17,30,0.06)' : 'transparent',
                                            cursor: 'pointer',
                                            transition: 'background-color 0.2s',
                                        }}
                                        aria-expanded={isOpen}
                                    >
                                        <div className="d-flex align-items-center gap-3 text-start">
                                            <div
                                                className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                                style={{ width: 40, height: 40, backgroundColor: isOpen ? THEME : 'rgba(155,17,30,0.1)', color: isOpen ? '#fff' : THEME, transition: 'all 0.2s', fontSize: '0.8rem', fontWeight: 700 }}
                                            >
                                                {dua.id}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: isOpen ? THEME : '#222' }}>{dua.name}</div>
                                                <div className="d-flex align-items-center gap-2 mt-1">
                                                    <span className="rounded-pill px-2 py-0" style={{ backgroundColor: 'rgba(155,17,30,0.1)', color: THEME, fontSize: '0.72rem', fontWeight: 600 }}>
                                                        {dua.category}
                                                    </span>
                                                    <span style={{ color: '#aaa', fontSize: '0.78rem' }}>{dua.source}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center gap-2 flex-shrink-0 ms-2">
                                            <span style={{ fontSize: '1rem', color: '#bbb', fontFamily: 'serif' }}>{dua.nameAr}</span>
                                            <i
                                                className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`}
                                                style={{ color: isOpen ? THEME : '#bbb', fontSize: '0.8rem', transition: 'color 0.2s' }}
                                            />
                                        </div>
                                    </button>

                                    {/* Expanded Content */}
                                    {isOpen && (
                                        <div style={{ borderTop: `1px solid rgba(155,17,30,0.12)`, animation: 'fadeIn 0.2s ease' }}>
                                            {/* Arabic */}
                                            <div className="px-4 pt-4 pb-3 text-end" dir="rtl" style={{ backgroundColor: 'rgba(155,17,30,0.03)' }}>
                                                <p style={{ fontSize: '1.6rem', lineHeight: 2.2, fontFamily: '"Traditional Arabic","Scheherazade New",serif', color: '#1a1a1a', margin: 0 }}>
                                                    {dua.arabic}
                                                </p>
                                            </div>
                                            {/* Transliteration */}
                                            <div className="px-4 py-2" style={{ backgroundColor: 'rgba(212,182,106,0.06)', borderTop: '1px solid rgba(155,17,30,0.08)' }}>
                                                <p className="mb-0" style={{ fontStyle: 'italic', color: '#8a6a30', fontSize: '0.9rem', lineHeight: 1.7 }}>
                                                    <i className="fas fa-language me-2" style={{ fontSize: '0.8rem' }} />
                                                    {dua.transliteration}
                                                </p>
                                            </div>
                                            {/* Meaning */}
                                            <div className="px-4 py-3" style={{ borderTop: '1px solid rgba(155,17,30,0.08)' }}>
                                                <div className="d-flex gap-2">
                                                    <i className="fas fa-book-open mt-1 flex-shrink-0" style={{ color: THEME, fontSize: '0.85rem' }} />
                                                    <p className="mb-0" style={{ color: '#444', fontSize: '0.88rem', lineHeight: 1.75 }}>
                                                        <strong style={{ color: THEME }}>Maksud: </strong>
                                                        {dua.meaning}
                                                    </p>
                                                </div>
                                            </div>
                                            {/* Source */}
                                            <div className="px-4 pb-3 pt-1">
                                                <span style={{ fontSize: '0.75rem', color: '#999' }}>
                                                    <i className="fas fa-check-circle me-1" style={{ color: '#5c9e5c' }} />
                                                    Rujukan: {dua.source}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <style>{`
                .dua-page { min-height: 100vh; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
                input:focus { border-color: rgba(155,17,30,0.5) !important; box-shadow: 0 0 0 2px rgba(155,17,30,0.1) !important; }
            `}</style>
        </div>
    );
}

