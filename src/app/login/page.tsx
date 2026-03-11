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

        // Simulate login
        if ((username === 'admin' && password === 'admin123') ||
            (username === 'rajaizzudin990@gmail.com' && password === 'chelseafc10')) {

            // Handle Remember Me
            if (rememberMe) {
                localStorage.setItem('remembered_username', username);
            } else {
                localStorage.removeItem('remembered_username');
            }

            // Set global auth state
            login({
                username: username === 'admin' ? 'Admin' : 'Raja Izzudin',
                email: username,
                isAdmin: true
            });

            setSuccess('Log masuk berjaya! Sedang mengalihkan...');
            setTimeout(() => {
                router.push('/dashboard');
            }, 1500);
        } else {
            setError('Nama pengguna atau kata laluan tidak sah');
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
                                        <p><a href="#">Lupa Kata Laluan?</a></p>
                                    </div>
                                </form>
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
