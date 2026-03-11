'use client';

import React from 'react';
import Link from 'next/link';

export default function SignupPage() {
    const [username, setUsername] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [fullName, setFullName] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [success, setSuccess] = React.useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!username || !email || !fullName || !password) {
            setError('Sila isi semua ruangan');
            return;
        }
        if (password !== confirmPassword) {
            setError('Kata laluan tidak sepadan');
            return;
        }

        setSuccess('Pengesahan borang berjaya!');
        setError('Fungsi pendaftaran akan dilaksanakan dengan integrasi backend.');
    };

    return (
        <section className="signup-section">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="signup-card">
                            <div className="signup-header">
                                <h2>Daftar Akaun</h2>
                            </div>
                            <div className="signup-body">
                                {error && <div className="alert alert-danger">{error}</div>}
                                {success && <div className="alert alert-success">{success}</div>}

                                <form onSubmit={handleSubmit} className="signup-form">
                                    <div className="mb-3">
                                        <label htmlFor="username" className="form-label">Nama Pengguna</label>
                                        <div className="input-group">
                                            <span className="input-group-text"><i className="fas fa-user"></i></span>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="username"
                                                value={username}
                                                onChange={(e) => setUsername(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Emel</label>
                                        <div className="input-group">
                                            <span className="input-group-text"><i className="fas fa-envelope"></i></span>
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="full_name" className="form-label">Nama Penuh</label>
                                        <div className="input-group">
                                            <span className="input-group-text"><i className="fas fa-id-card"></i></span>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="full_name"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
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
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label" htmlFor="confirm_password">Sahkan Kata Laluan</label>
                                        <div className="input-group">
                                            <span className="input-group-text"><i className="fas fa-lock"></i></span>
                                            <input
                                                type="password"
                                                className="form-control"
                                                id="confirm_password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3 form-check">
                                        <input type="checkbox" className="form-check-input" id="terms" required />
                                        <label className="form-check-label" htmlFor="terms">Saya bersetuju dengan <a href="#">Terma dan Syarat</a></label>
                                    </div>
                                    <div className="d-grid gap-2 mb-3">
                                        <button type="submit" className="btn btn-primary">Daftar</button>
                                    </div>
                                    <div className="text-center">
                                        <p>Sudah ada akaun? <Link href="/login">Log Masuk</Link></p>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .signup-section {
          padding: 60px 0;
          background-color: #f5f2ef;
          background-image: url('/assets/bg-pattern.svg');
          background-repeat: repeat;
          background-size: 120px 120px;
          min-height: calc(100vh - 76px);
        }
        .signup-card {
          background-color: white;
          border-radius: var(--border-radius, 8px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          overflow: hidden;
          margin-bottom: 30px;
        }
        .signup-header {
          background-color: var(--primary-color, #2c3e50);
          color: white;
          padding: 20px;
          text-align: center;
        }
        .signup-body {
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
