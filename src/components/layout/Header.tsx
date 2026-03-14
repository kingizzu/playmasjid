'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const pathname = usePathname();
  const { isLoggedIn, user, avatarUrl, logout } = useAuth();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`main-header sticky-top transition-all ${scrolled ? 'scrolled shadow-sm' : ''}`}>
      <nav className="navbar navbar-expand-lg py-3">
        <div className="container">
          <Link
            href={isLoggedIn ? "/dashboard" : "/"}
            className="navbar-brand d-flex align-items-center text-decoration-none"
          >
            <div className="logo-wrapper position-relative me-2">
              <img src="/assets/logo.svg" alt="PlayMasjid Logo" className="logo" style={{ height: '40px', width: 'auto', filter: 'brightness(0) invert(1)' }} />
            </div>
            <span className="logo-text fw-bold fs-3 text-white">PlayMasjid</span>
          </Link>

          <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" style={{ filter: 'brightness(0) invert(1)' }}></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              {/* Navigation links removed for minimalist design parity */}
            </ul>

            <div className="header-actions d-flex align-items-center gap-3">
              <ThemeToggle />
              <div className="auth-wrapper">
                {isLoggedIn ? (
                  <div className="dropdown">
                    <button
                      className="btn user-profile-btn d-flex align-items-center gap-2 px-3 py-1 rounded-pill border-0 shadow-sm"
                      type="button"
                      id="userDropdown"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)' }}
                    >
                      <div className="user-avatar-small rounded-circle d-flex align-items-center justify-content-center bg-white text-primary-theme overflow-hidden" style={{ width: '32px', height: '32px' }}>
                        {avatarUrl ? (
                          <img src={avatarUrl} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <i className="fas fa-user"></i>
                        )}
                      </div>
                      <span className="user-name-text d-none d-md-inline small fw-bold text-white">{user?.username}</span>
                      <i className="fas fa-chevron-down small text-white opacity-50"></i>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg mt-2 p-2" aria-labelledby="userDropdown" style={{ borderRadius: '15px', minWidth: '200px' }}>
                      <li><h6 className="dropdown-header px-3 pb-2 text-muted">Akaun Saya</h6></li>
                      <li><Link className="dropdown-item rounded-3 py-2" href="/dashboard"><i className="fas fa-th-large me-2 opacity-50"></i> Dashboard</Link></li>
                      <li><Link className="dropdown-item rounded-3 py-2" href="/profile"><i className="fas fa-user-circle me-2 opacity-50"></i> Profil</Link></li>
                      <li><hr className="dropdown-divider opacity-10" /></li>
                      <li>
                        <button className="dropdown-item rounded-3 py-2 text-danger" onClick={logout}>
                          <i className="fas fa-sign-out-alt me-2 opacity-50"></i> Log Keluar
                        </button>
                      </li>
                    </ul>
                  </div>
                ) : (
                  pathname !== '/login' && pathname !== '/signup' && (
                    <div className="d-flex gap-3">
                      <Link href="/login" className="btn btn-outline-white rounded-pill px-4 py-2 small fw-bold transition-all hover-scale" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>LOG MASUK</Link>
                      <Link href="/signup" className="btn btn-white text-primary-theme rounded-pill px-4 py-2 small fw-bold shadow-sm transition-all hover-scale" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>DAFTAR</Link>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
      <style jsx>{`
        .main-header {
          background: #9b111e;
          z-index: 1000;
          border-bottom: 2px solid rgba(255, 255, 255, 0.1);
        }
        .transition-all {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .btn-outline-white {
          color: white;
          border: 2px solid white;
          background: transparent;
        }
        .btn-outline-white:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        .btn-white {
          background: white;
          color: #9b111e !important;
          border: 2px solid white;
        }
        .btn-white:hover {
          background: #f8f8f8;
          transform: scale(1.05);
        }
        .text-primary-theme {
          color: #9b111e;
        }
        .hover-scale:hover {
          transform: scale(1.05);
        }
        .bg-white-soft {
          background-color: rgba(255, 255, 255, 0.2);
        }
        .logo-text {
          letter-spacing: -0.5px;
        }
      `}</style>
    </header>
  );
};

export default Header;
