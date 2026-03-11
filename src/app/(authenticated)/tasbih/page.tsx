'use client';

import React, { useState } from 'react';

const phrases = [
    'سُبْحَانَ اللّهِ',
    'الْحَمْدُ لِلَّهِ',
    'اللَّهُ أَكْبَرُ',
    'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    'أَسْتَغْفِرُ اللّهَ'
];

export default function TasbihPage() {
    const [beads, setBeads] = useState(0);
    const [rounds, setRounds] = useState(0);
    const [phraseIndex, setPhraseIndex] = useState(0);

    const handleTap = () => {
        setBeads(prev => {
            if (prev + 1 > 33) {
                setRounds(r => r + 1);
                return 1;
            }
            return prev + 1;
        });
    };

    const handleReset = () => {
        setBeads(0);
        setRounds(0);
    };

    return (
        <div className="tasbih-page p-4">
            <h1 className="page-title text-center mb-4">Manage Tasbih</h1>

            <div className="tasbih-container mx-auto" style={{ maxWidth: '800px' }}>
                <div className="tasbih-counter-container p-5 bg-light rounded shadow-sm d-flex flex-column align-items-center gap-4">
                    <div className="counter-display d-flex gap-5">
                        <div className="counter-item p-3 text-white text-center rounded-pill shadow-sm" style={{ backgroundColor: '#9b111e', minWidth: '120px' }}>
                            <div className="h1 fw-bold mb-0">{rounds}</div>
                            <div className="small">Round</div>
                        </div>
                        <div className="counter-item p-3 text-center rounded-pill shadow-sm" style={{ backgroundColor: 'rgba(155, 17, 30, 0.1)', color: '#9b111e', minWidth: '120px' }}>
                            <div className="h1 fw-bold mb-0">{beads}</div>
                            <div className="small">Beads</div>
                        </div>
                    </div>

                    <button onClick={handleReset} className="btn-reset border-0 bg-transparent text-muted h3" title="Reset">
                        <i className="fas fa-sync-alt"></i>
                    </button>

                    <div className="tasbih-phrase p-4 w-100 bg-white border rounded text-center h1" style={{ backgroundColor: '#f9f5e8', direction: 'rtl', border: '1px solid #ddd !important', maxWidth: '450px' }}>
                        {phrases[phraseIndex]}
                    </div>

                    <div className="tasbih-controls d-flex justify-content-between w-100" style={{ maxWidth: '450px' }}>
                        <button onClick={() => setPhraseIndex((phraseIndex - 1 + phrases.length) % phrases.length)} className="btn btn-outline-secondary rounded-circle" style={{ width: '45px', height: '45px' }}>
                            <i className="fas fa-arrow-left"></i>
                        </button>
                        <button onClick={() => setPhraseIndex((phraseIndex + 1) % phrases.length)} className="btn btn-outline-secondary rounded-circle" style={{ width: '45px', height: '45px' }}>
                            <i className="fas fa-arrow-right"></i>
                        </button>
                    </div>

                    <button
                        onClick={handleTap}
                        className="btn-tap d-flex flex-column align-items-center justify-content-center border-0 text-white rounded-circle shadow"
                        style={{ backgroundColor: '#9b111e', width: '120px', height: '120px', transition: 'transform 0.1s' }}
                        onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
                        onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <div style={{ transform: 'rotate(-10deg)', fontWeight: 'bold' }}>Tap me</div>
                        <i className="fas fa-hand-pointer mt-1 h4"></i>
                    </button>
                </div>

                <div className="action-buttons d-flex justify-content-between mt-4">
                    <button className="btn text-white px-4 py-2 fw-bold" style={{ backgroundColor: '#9b111e' }}>Edit</button>
                    <button className="btn text-white px-4 py-2 fw-bold" style={{ backgroundColor: '#9b111e' }}>Update</button>
                </div>
            </div>

            <style jsx>{`
        .tasbih-page {
          min-height: 100vh;
        }
        .btn-reset:hover {
          color: #333 !important;
          transform: rotate(180deg);
        }
      `}</style>
        </div>
    );
}
