import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="main-footer pt-5 pb-3">
            <div className="container">
                <div className="row gy-4 divider-border pb-5 mb-4">
                    <div className="col-md-6">
                        <h4 className="footer-title mb-4">Tentang PlayMasjid</h4>
                        <p className="footer-description text-white-50 pe-md-5" style={{ fontSize: '0.95rem', lineHeight: '1.8' }}>
                            Sebuah aplikasi dan laman web bagi memudahkan pengguna Masjid Jamek Muhammadi Kota Bharu, Kelantan mengetahui secara mendalam tentang keunikan masjid yang tersergam indah ini.
                        </p>
                    </div>
                    <div className="col-md-6">
                        <h4 className="footer-title mb-4">Hubungi Kami</h4>
                        <ul className="list-unstyled contact-list">
                            <li className="d-flex align-items-start mb-3">
                                <i className="fas fa-map-marker-alt mt-1 me-3 footer-icon"></i>
                                <span className="text-white-50">Jalan Sultanah Zainab, Kota Bharu, Kelantan</span>
                            </li>
                            <li className="d-flex align-items-center mb-3">
                                <i className="fas fa-phone-alt me-3 footer-icon"></i>
                                <span className="text-white-50">019-2771380</span>
                            </li>
                            <li className="d-flex align-items-center mb-3">
                                <i className="fas fa-envelope me-3 footer-icon"></i>
                                <span className="text-white-50">info@playmasjid-emjmk.replit.app</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12 text-center">
                        <p className="copyright text-white-50 small mb-0">
                            &copy; 2025 PlayMasjid. Hak Cipta Terpelihara.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
