'use client';

import React from 'react';
import Link from 'next/link';


import Footer from '@/components/layout/Footer';

const Home = () => {
  const [prayerTimes, setPrayerTimes] = React.useState<any>(null);
  const [nextPrayer, setNextPrayer] = React.useState({ name: 'Loading...', time: '--:--' });
  const [countdown, setCountdown] = React.useState('Calculation...');

  React.useEffect(() => {
    fetch('/api/prayer-times')
      .then(res => res.json())
      .then(data => {
        setPrayerTimes(data);
      })
      .catch(err => console.error('Failed to fetch prayer times', err));
  }, []);

  React.useEffect(() => {
    if (!prayerTimes) return;

    const timer = setInterval(() => {
      const now = new Date();
      const prayers = [
        { name: 'Subuh', time: prayerTimes.Fajr },
        { name: 'Zuhur', time: prayerTimes.Dhuhr },
        { name: 'Asar', time: prayerTimes.Asr },
        { name: 'Maghrib', time: prayerTimes.Maghrib },
        { name: 'Isyak', time: prayerTimes.Isha },
      ];

      let next = null;
      for (const prayer of prayers) {
        const [hours, minutes] = prayer.time.split(':');
        const prayerDate = new Date();
        prayerDate.setHours(parseInt(hours), parseInt(minutes), 0);

        if (prayerDate > now) {
          next = { ...prayer, date: prayerDate };
          break;
        }
      }

      if (!next) {
        // Next prayer is Subuh tomorrow
        const [hours, minutes] = prayers[0].time.split(':');
        const prayerDate = new Date();
        prayerDate.setDate(prayerDate.getDate() + 1);
        prayerDate.setHours(parseInt(hours), parseInt(minutes), 0);
        next = { ...prayers[0], name: 'Subuh (Esok)', date: prayerDate };
      }

      setNextPrayer({ name: next.name, time: next.time });

      const diff = next.date.getTime() - now.getTime();
      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      let countdownStr = '';
      if (h > 0) countdownStr += `${h} jam `;
      if (m > 0 || h > 0) countdownStr += `${m} minit `;
      countdownStr += `${s} saat`;
      setCountdown(countdownStr);
    }, 1000);

    return () => clearInterval(timer);
  }, [prayerTimes]);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="display-3 fw-bold mb-4">Selamat Datang ke <br /> Masjid Jamek <br /> Muhammadi</h1>
              <p className="lead mb-5 opacity-90">Sebuah masjid bersejarah di Kota Bharu, Kelantan dengan warisan budaya yang kaya.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Prayer Times Section */}
      <section className="prayer-times-section" id="prayer-times">
        <div className="container">
          <div className="waktu-solat-header">
            <div className="waktu-solat-title position-relative">
              WAKTU SOLAT <i className="fas fa-mosque ms-2"></i>
            </div>
            <div className="location-subtitle">
              Masjid Jamek Muhammadi, Kota Bharu, Kelantan
            </div>
          </div>

          <div className="next-prayer-card-v2">
            <div className="next-prayer-label">
              <i className="fas fa-mosque" style={{ fontSize: '0.9rem' }}></i>
              Solat Berikutnya: {nextPrayer.name}
            </div>
            <div className="next-prayer-time-v2">
              {nextPrayer.time}
            </div>
            <div className="countdown-label-v2">
              Kiraan masa sebelum waktu solat berikutnya:
            </div>
            <div className="countdown-digits-v2">
              {countdown}
            </div>
          </div>

          <div className="table-responsive">
            <table className="table prayer-table-v2">
              <thead>
                <tr>
                  <th>TARIKH</th>
                  <th>SUBUH</th>
                  <th>ZUHUR</th>
                  <th>ASAR</th>
                  <th>MAGHRIB</th>
                  <th>ISYAK</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 7 }).map((_, index) => {
                  const date = new Date();
                  date.setDate(date.getDate() + index);

                  const dayNames = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
                  const dayName = index === 0 ? 'Hari Ini' : dayNames[date.getDay()];

                  // Mock offsets for future days to simulate gradual shift
                  const offset = index * 2; // +2 minutes per day
                  const getTime = (base: string) => {
                    if (!base || base === '--:--') return '--:--';
                    const [h, m] = base.split(':').map(Number);
                    const totalMins = h * 60 + m + offset;
                    const finalH = Math.floor(totalMins / 60) % 24;
                    const finalM = totalMins % 60;
                    return `${String(finalH).padStart(2, '0')}:${String(finalM).padStart(2, '0')}`;
                  };

                  const baseTimes = prayerTimes || {
                    Fajr: '06:13',
                    Dhuhr: '13:23',
                    Asr: '16:39',
                    Maghrib: '19:23',
                    Isha: '20:29'
                  };

                  return (
                    <tr key={index}>
                      <td>{dayName}</td>
                      <td>{getTime(baseTimes.Fajr)}</td>
                      <td>{getTime(baseTimes.Dhuhr)}</td>
                      <td>{getTime(baseTimes.Asr)}</td>
                      <td>{getTime(baseTimes.Maghrib)}</td>
                      <td>{getTime(baseTimes.Isha)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Modern Card Grid Section */}
      <section className="modern-sections-grid">
        <div className="container">
          <div className="row g-4">
            {/* Maklumat Card */}
            <div className="col-lg-4 col-md-6">
              <div className="modern-card">
                <div className="modern-card-header">
                  <i className="fas fa-info" style={{ backgroundColor: '#9b111e', color: 'white', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
                  <h2>Maklumat</h2>
                </div>
                <div className="modern-card-body">
                  <div className="bg-cream-light text-muted">
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                      Masjid Muhammadi di Kota Bharu, Kelantan, merupakan masjid bersejarah yang dibina pada tahun 1867 semasa pemerintahan Sultan Muhammad II dan dinamakan sempena Sultan Muhammad IV. Terletak di Jalan Sultanah Zainab, ia terkenal dengan seni bina tradisional Melayu bercorak pengaruh Timur Tengah, menjadikannya simbol warisan Islam di Kelantan.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Lokasi Kami Card */}
            <div className="col-lg-4 col-md-6">
              <div className="modern-card">
                <div className="modern-card-header">
                  <i className="fas fa-map-marker-alt" style={{ backgroundColor: '#9b111e', color: 'white', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
                  <h2>Lokasi Kami</h2>
                </div>
                <div className="modern-card-body text-center">
                  <div className="mosque-map-modern">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.0142385108!2d102.23594167586522!3d6.128795927591605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31b6af53c39976cf%3A0x6d9f8df5b38d388e!2sMasjid%20Muhammadi!5e0!3m2!1sen!2smy!4v1709544747000!5m2!1sen!2smy"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Masjid Muhammadi Location"
                    ></iframe>
                  </div>
                  <p className="small text-muted mb-3">
                    Masjid Jamek Muhammadi<br />
                    Jalan Sultanah Zainab, Kota Bharu, Kelantan
                  </p>
                  <a
                    className="btn-card-action"
                    href="https://www.google.com/maps/place/Masjid+Muhammadi/@6.128796,102.235942,17z"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Lihat Peta Lebih Besar
                  </a>
                </div>
              </div>
            </div>

            {/* Arah Kiblat Card */}
            <div className="col-lg-4 col-md-12">
              <div className="modern-card">
                <div className="modern-card-header">
                  <i className="fas fa-compass" style={{ backgroundColor: '#9b111e', color: 'white', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}></i>
                  <h2>Arah Kiblat</h2>
                </div>
                <div className="modern-card-body text-center">
                  <div className="qibla-compass-modern">
                    <img src="/assets/qibla-compass.svg" alt="Compass" className="img-fluid" />
                  </div>
                  <p className="small text-muted mb-3">
                    Arah Kiblat adalah 291° Barat dari lokasi anda
                  </p>
                  <Link className="btn-card-action" href="/qibla">
                    Dapatkan Arah Terperinci
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="sosial-media-section">
        <div className="container">
          <div className="sosial-media-header">
            <h2>Sosial Media</h2>
            <i className="fas fa-share-alt"></i>
          </div>

          <div className="social-grid-modern">
            <a href="https://www.tiktok.com/@masjid.jamek.muha" className="social-box-modern" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-tiktok"></i>
              <span>TikTok</span>
            </a>
            <a href="https://www.instagram.com/masjidmuhammadikb/" className="social-box-modern" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
              <span>Instagram</span>
            </a>
            <a href="https://www.facebook.com/p/Masjid-Jamek-Muhammadi-Kota-Bharu-100064477818306" className="social-box-modern" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
              <span>Facebook</span>
            </a>
            <a href="https://www.youtube.com/@masjidmuhammadimedia97" className="social-box-modern" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube"></i>
              <span>YouTube</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        .static-map-container {
            position: relative;
            text-align: center;
        }
        .map-overlay {
            position: absolute;
            top: 50%;
            left: 50%;
            }
      `}</style>
    </div>
  );
};

export default Home;
