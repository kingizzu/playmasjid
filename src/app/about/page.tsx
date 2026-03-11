import React from 'react';

export default function AboutPage() {
    return (
        <div className="about-page" style={{ backgroundColor: '#f5f2ef', backgroundImage: "url('/assets/bg-pattern.svg')", backgroundRepeat: 'repeat', backgroundSize: '120px 120px', minHeight: 'calc(100vh - 76px)' }}>
            <section className="about-hero-section py-5 bg-primary text-white text-center">
                <div className="container">
                    <h1 className="display-4">Tentang PlayMasjid</h1>
                    <p className="lead">Masjid Jamek Muhammadi, Pusat Islam Kota Bharu</p>
                </div>
            </section>

            <section className="about-content-section py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-8">
                            <h2>Latar Belakang Sejarah</h2>
                            <p>Masjid Muhammadi di Kota Bharu, Kelantan, merupakan masjid bersejarah yang dibina pada tahun 1867 semasa pemerintahan Sultan Muhammad II dan dinamakan sempena Sultan Muhammad IV.</p>
                            <p>Terletak di Jalan Sultanah Zainab, ia terkenal dengan seni bina tradisional Melayu bercorak pengaruh Timur Tengah, menjadikannya simbol warisan Islam di Kelantan. Masjid ini juga berfungsi sebagai pusat pembelajaran agama dan dakwah, serta sering menjadi lokasi acara keagamaan utama.</p>

                            <h3 className="mt-4">Misi Kami</h3>
                            <p>Menyediakan tempat yang tenang untuk ibadat dan memupuk komuniti Islam yang kukuh, berilmu, dan penyayang melalui pendidikan dan penyebaran dakwah.</p>
                        </div>
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm p-4">
                                <h4>Maklumat Masjid</h4>
                                <ul className="list-unstyled">
                                    <li className="mb-2"><strong>Ditubuhkan:</strong> 1867</li>
                                    <li className="mb-2"><strong>Lokasi:</strong> Kota Bharu</li>
                                    <li className="mb-2"><strong>Kapasiti:</strong> 2000+ jemaah</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
