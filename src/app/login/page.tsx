'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [rememberMe, setRememberMe] = React.useState(false);
    const [error, setError] = React.useState('');
    const [success, setSuccess] = React.useState('');
    const [showForgot, setShowForgot] = React.useState(false);
    const [forgotEmail, setForgotEmail] = React.useState('');
    const [forgotMsg, setForgotMsg] = React.useState('');
    const [forgotLink, setForgotLink] = React.useState('');
    const [forgotLoading, setForgotLoading] = React.useState(false);

    const readUsers = () => {
        if (typeof window === 'undefined') return [];
        const raw = localStorage.getItem('playmasjid_users');
        if (!raw) return [];
        try {
            return JSON.parse(raw) as Array<{ username: string; email: string; phone: string; password: string; backupCodes: string[] }>;
        } catch {
            return [];
        }
    };

    // Load saved username on mount
    React.useEffect(() => {
        const savedUsername = localStorage.getItem('remembered_username');
        if (savedUsername) {
            setUsername(savedUsername);
            setRememberMe(true);
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!username) {
            setError('Sila masukkan nama pengguna anda');
            return;
        }
        if (!password) {
            setError('Sila masukkan kata laluan anda');
            return;
        }

        // Check override passwords from localStorage (set via reset flow)
        let overridePass: string | undefined;
        if (typeof window !== 'undefined') {
            const raw = localStorage.getItem('playmasjid_password_overrides');
            if (raw) {
                try {
                    const parsed = JSON.parse(raw) as Record<string, string>;
                    overridePass = parsed[username];
                } catch { }
            }
        }

        const isOverrideValid = overridePass && password === overridePass;
        const isDefaultValid =
            (username === 'admin' && password === 'admin123') ||
            (username === 'rajaizzudin990@gmail.com' && password === 'chelseafc10');
        const localUsers = readUsers();
        const localUser = localUsers.find(u => u.username === username || u.email === username);
        const isLocalValid = localUser && localUser.password === password;

        if (isOverrideValid || isDefaultValid || isLocalValid) {

            // Handle Remember Me
            if (rememberMe) {
                localStorage.setItem('remembered_username', username);
            } else {
                localStorage.removeItem('remembered_username');
            }

            // Set global auth state
            const displayName =
                username === 'admin' ? 'Admin' :
                    username === 'rajaizzudin990@gmail.com' ? 'Raja Izzudin' :
                        (localUser?.username || username);
            const emailValue = localUser?.email || username;

            login({
                username: displayName,
                email: emailValue,
                isAdmin: username === 'admin'
            });

            setSuccess('Log masuk berjaya! Sedang mengalihkan...');
            setTimeout(() => {
                router.push('/dashboard');
            }, 1500);
        } else {
            setError('Nama pengguna atau kata laluan tidak sah');
        }
    };

    const handleForgotSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setForgotMsg('');
        setForgotLink('');

        if (!forgotEmail) {
            setForgotMsg('Sila masukkan emel anda.');
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(forgotEmail)) {
            setForgotMsg('Emel tidak sah.');
            return;
        }
        setForgotLoading(true);
        try {
            const res = await fetch('/api/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmail }),
            });
            const data = await res.json().catch(() => null);
            if (res.ok) {
                if (data?.resetUrl) {
                    setForgotLink(data.resetUrl);
                    setForgotMsg('Pautan reset tersedia. Sila gunakan pautan di bawah.');
                } else {
                    setForgotMsg('Jika emel wujud dalam sistem, pautan reset akan dihantar.');
                }
            } else {
                setForgotMsg(data?.error || 'Gagal menghantar emel. Cuba lagi.');
            }
        } catch {
            setForgotMsg('Gagal menghantar emel. Cuba lagi.');
        } finally {
            setForgotLoading(false);
        }
    };

    return (
        <section className="login-section">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="login-card">
                            <div className="login-header">
                                <h2>Log Masuk ke PlayMasjid</h2>
                            </div>
                            <div className="login-body">
                                {error && <div className="alert alert-danger">{error}</div>}
                                {success && <div className="alert alert-success">{success}</div>}

                                <form onSubmit={handleSubmit} className="login-form">
                                    <div className="mb-3">
                                        <label htmlFor="username" className="form-label">Nama Pengguna / Emel</label>
                                        <div className="input-group">
                                            <span className="input-group-text"><i className="fas fa-user"></i></span>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="username"
                                                name="username"
                                                autoComplete="username"
                                                value={username}
                                                onChange={(e) => setUsername(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="password" className="form-label">Kata Laluan</label>
                                        <div className="input-group">
                                            <span className="input-group-text"><i className="fas fa-lock"></i></span>
                                            <input
                                                type="password"
                                                className="form-control"
                                                id="password"
                                                name="password"
                                                autoComplete="current-password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3 form-check">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            id="remember-me"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                        />
                                        <label className="form-check-label" htmlFor="remember-me">Ingat saya</label>
                                    </div>
                                    <div className="d-grid gap-2 mb-3">
                                        <button type="submit" className="btn btn-primary">Log Masuk</button>
                                    </div>
                                    <div className="text-center">
                                        <p>Tiada akaun? <Link href="/signup">Daftar</Link></p>
                                        <p>
                                            <button
                                                type="button"
                                                className="btn btn-link p-0"
                                                onClick={() => setShowForgot(prev => !prev)}
                                            >
                                                Lupa Kata Laluan?
                                            </button>
                                        </p>
                                    </div>
                                </form>

                                {showForgot && (
                                    <div className="mt-4 p-3 rounded-3" style={{ backgroundColor: '#f8f8f8', border: '1px solid #eee' }}>
                                        <h6 className="fw-bold mb-2">Reset Kata Laluan</h6>
                                        <form onSubmit={handleForgotSubmit} className="d-flex flex-column gap-2">
                                            <input
                                                type="email"
                                                className="form-control"
                                                placeholder="Emel anda"
                                                value={forgotEmail}
                                                onChange={(e) => setForgotEmail(e.target.value)}
                                            />
                                            <button type="submit" className="btn btn-primary" disabled={forgotLoading}>
                                                {forgotLoading ? 'Menghantar...' : 'Hantar Pautan Reset'}
                                            </button>
                                        </form>
                                        {forgotMsg && (
                                            <div className="small mt-2 text-muted">{forgotMsg}</div>
                                        )}
                                        {forgotLink && (
                                            <div className="small mt-2">
                                                <a href={forgotLink} className="text-decoration-underline">
                                                    Buka pautan reset kata laluan
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .login-section {
          padding: 60px 0;
          background-color: #f5f2ef;
          background-image: url('/assets/bg-pattern.svg');
          background-repeat: repeat;
          background-size: 120px 120px;
          min-height: calc(100vh - 76px);
        }
        .login-card {
          background-color: white;
          border-radius: var(--border-radius, 8px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          overflow: hidden;
          margin-bottom: 30px;
        }
        .login-header {
          background-color: var(--primary-color, #2c3e50);
          color: white;
          padding: 20px;
          text-align: center;
        }
        .login-body {
          padding: 30px;
        }
        .btn-primary {
          background-color: var(--primary-color, #2c3e50);
          border-color: var(--primary-color, #2c3e50);
        }
        .btn-primary:hover {
          background-color: var(--primary-dark, #1a252f);
        }
      `}</style>
        </section>
    );
}
