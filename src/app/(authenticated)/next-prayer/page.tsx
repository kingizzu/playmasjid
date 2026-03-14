'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function NextPrayerPage() {
    const [prayerData, setPrayerData] = useState<any>(null);
    const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
    const [nextPrayer, setNextPrayer] = useState({ name: 'Loading...', time: '--:--' });
    const [isAdhanPlaying, setIsAdhanPlaying] = useState(false);
    const audioRef = React.useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Request Notification Permission immediately
        if ('Notification' in window) {
            Notification.requestPermission();
        }

        fetch('/api/prayer-times')
            .then(res => res.json())
            .then(data => setPrayerData(data))
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        if (!prayerData) return;

        const updateCountdown = () => {
            const now = new Date();
            const prayers = [
                { name: 'SUBUH', time: prayerData.Fajr },
                { name: 'ZUHUR', time: prayerData.Dhuhr },
                { name: 'ASAR', time: prayerData.Asr },
                { name: 'MAGHRIB', time: prayerData.Maghrib },
                { name: 'ISYAK', time: prayerData.Isha },
            ];

            let found = false;
            for (const prayer of prayers) {
                const [hours, minutes] = prayer.time.split(':');
                const prayerDate = new Date();
                prayerDate.setHours(parseInt(hours), parseInt(minutes), 0);

                if (prayerDate > now) {
                    setNextPrayer(prayer);
                    const diff = prayerDate.getTime() - now.getTime();
                    
                    // Adhan Trigger Logic (when diff is less than 1 second, or when exact match)
                    // Added flag to prevent continuous looping during that minute
                    if (diff <= 1000 && diff >= 0 && !isAdhanPlaying) {
                        triggerAdhan(prayer.name);
                    }

                    setTimeLeft({
                        hours: Math.floor(diff / (1000 * 60 * 60)),
                        minutes: Math.floor((diff / (1000 * 60)) % 60),
                        seconds: Math.floor((diff / 1000) % 60)
                    });
                    found = true;
                    break;
                }
            }

            if (!found) {
                setNextPrayer({ name: 'SUBUH (Tomorrow)', time: prayerData.Fajr });
                // Simplified for tomorrow
                setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
            }
        };

        const timer = setInterval(updateCountdown, 1000);
        updateCountdown();
        return () => clearInterval(timer);
    }, [prayerData, isAdhanPlaying]);

    const triggerAdhan = (prayerName: string) => {
        setIsAdhanPlaying(true);
        if (audioRef.current) {
            audioRef.current.play().catch(console.error);
        }

        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Waktu Solat Masuk', {
                body: `Telah masuk waktu solat fardhu ${prayerName} untuk kawasan Kota Bharu dan kawasan sewaktu dengannya.`,
                icon: '/assets/logo.png', // Fallback, will show default if not found
            });
        }
    };

    const todayPrayers = prayerData ? [
        { name: 'SUBUH', time: prayerData.Fajr },
        { name: 'ZUHUR', time: prayerData.Dhuhr },
        { name: 'ASAR', time: prayerData.Asr },
        { name: 'MAGHRIB', time: prayerData.Maghrib },
        { name: 'ISYAK', time: prayerData.Isha },
    ] : [];

    return (
        <div className="next-prayer-page">
            <section className="next-prayer-hero-section">
                <div className="container text-center">
                    <h1 className="display-4">Next Prayer Times</h1>
                    <p className="lead">Stay informed about the upcoming prayer times</p>
                </div>
            </section>

            <section className="next-prayer-content-section py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="next-prayer-card">
                                <div className="next-prayer-header text-center py-3">
                                    <h2>Next Prayer</h2>
                                </div>
                                <div className="next-prayer-body text-center p-4">
                                    <div className="next-prayer-time mb-4">
                                        <h3>{nextPrayer.name}</h3>
                                        <div className="time-display display-1 fw-bold">{nextPrayer.time}</div>
                                    </div>

                                    <div className="time-remaining mt-4">
                                        <h4>Time Remaining</h4>
                                        <div className="countdown-timer d-flex justify-content-center gap-4 mt-3">
                                            <div className="countdown-item">
                                                <div className="h2 mb-0 fw-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                                                <span className="countdown-label">Hours</span>
                                            </div>
                                            <div className="countdown-item">
                                                <div className="h2 mb-0 fw-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                                                <span className="countdown-label">Minutes</span>
                                            </div>
                                            <div className="countdown-item">
                                                <div className="h2 mb-0 fw-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                                                <span className="countdown-label">Seconds</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-5">
                        <div className="col-md-12">
                            <div className="today-prayers-card card">
                                <div className="card-header text-white p-3" style={{ backgroundColor: '#9b111e' }}>
                                    <h3 className="mb-0">Today's Prayer Schedule</h3>
                                    <div className="date-display">{prayerData?.date || 'Loading...'}</div>
                                </div>
                                <div className="card-body">
                                    <div className="prayer-schedule d-flex justify-content-around flex-wrap gap-3">
                                        {todayPrayers.map((prayer, i) => (
                                            <div key={i} className="prayer-item text-center">
                                                <div className="prayer-name fw-bold">{prayer.name}</div>
                                                <div className="prayer-time">{prayer.time}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Audio Element Hidden */}
            <audio ref={audioRef} src="/assets/audio/adhan.mp3" preload="auto"></audio>

            <style jsx>{`
        .next-prayer-hero-section {
          background-color: var(--primary-color, #2c3e50);
          color: white;
          padding: 60px 0;
        }
        .next-prayer-card {
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        .next-prayer-header {
          background-color: #9b111e;
          color: white;
        }
        .time-display {
          color: var(--primary-color, #2c3e50);
        }
        .countdown-item {
          text-align: center;
        }
        .countdown-label {
          font-size: 0.8rem;
          color: #7f8c8d;
          text-transform: uppercase;
        }
      `}</style>
        </div>
    );
}
