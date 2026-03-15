'use client';

import React from 'react';
import Link from 'next/link';

export default function SignupPage() {
    const [username, setUsername] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [fullName, setFullName] = React.useState('');
    const [phone, setPhone] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [success, setSuccess] = React.useState('');
    const [backupCodes, setBackupCodes] = React.useState<string[]>([]);

    const generateBackupCodes = () => {
        const codes: string[] = [];
        for (let i = 0; i < 6; i++) {
            const code = Math.random().toString(36).slice(2, 10).toUpperCase();
            codes.push(code);
        }
        return codes;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!username || !email || !fullName || !phone || !password) {
            setError('Sila isi semua ruangan');
            return;
        }
        if (!/^\+?[1-9]\d{7,14}$/.test(phone)) {
            setError('Nombor telefon tidak sah. Gunakan format antarabangsa (E.164).');
            return;
        }
        if (password !== confirmPassword) {
            setError('Kata laluan tidak sepadan');
            return;
        }

        // Simpan pengguna secara tempatan (demo)
        if (typeof window !== 'undefined') {
            const raw = localStorage.getItem('playmasjid_users');
            const users = raw ? (JSON.parse(raw) as any[]) : [];
            if (users.some(u => u.email === email || u.username === username)) {
                setError('Akaun dengan emel atau nama pengguna ini sudah wujud.');
                return;
            }
            const codes = generateBackupCodes();
            users.push({ username, email, fullName, phone, password, backupCodes: codes });
            localStorage.setItem('playmasjid_users', JSON.stringify(users));
            setBackupCodes(codes);
        }

        setSuccess('Pendaftaran berjaya! Sila simpan kod sandaran anda.');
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
                                        <label htmlFor="phone" className="form-label">Nombor Telefon</label>
                                        <div className="input-group">
                                            <span className="input-group-text"><i className="fas fa-phone"></i></span>
                                            <input
                                                type="tel"
                                                className="form-control"
                                                id="phone"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="+60123456789"
                                            />
                                        </div>
                                        <div className="form-text">Gunakan format antarabangsa (E.164).</div>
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

                                {backupCodes.length > 0 && (
                                    <div className="mt-4 p-3 rounded-3" style={{ backgroundColor: '#f8f8f8', border: '1px solid #eee' }}>
                                        <h6 className="fw-bold mb-2">Kod Sandaran (Simpan Dengan Selamat)</h6>
                                        <div className="d-flex flex-wrap gap-2">
                                            {backupCodes.map(code => (
                                                <span key={code} className="badge bg-dark">{code}</span>
                                            ))}
                                        </div>
                                        <div className="small text-muted mt-2">Kod ini digunakan untuk pemulihan jika anda lupa emel.</div>
                                    </div>
                                )}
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
