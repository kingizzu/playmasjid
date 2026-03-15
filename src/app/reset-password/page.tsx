'use client';

import React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token') || '';

  const [password, setPassword] = React.useState('');
  const [confirm, setConfirm] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const readUsers = () => {
    if (typeof window === 'undefined') return [];
    const raw = localStorage.getItem('playmasjid_users');
    if (!raw) return [];
    try {
      return JSON.parse(raw) as Array<{ username: string; email: string }>;
    } catch {
      return [];
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (!password || password.length < 6) {
      setMessage('Kata laluan mesti sekurang-kurangnya 6 aksara.');
      return;
    }
    if (password !== confirm) {
      setMessage('Sahkan kata laluan tidak sepadan.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setMessage(data?.error || 'Token tidak sah.');
        return;
      }

      const email = data?.email;
      if (email && typeof window !== 'undefined') {
        const raw = localStorage.getItem('playmasjid_password_overrides');
        let overrides: Record<string, string> = {};
        try {
          overrides = raw ? (JSON.parse(raw) as Record<string, string>) : {};
        } catch {
          overrides = {};
        }
        overrides[email] = password;
        const users = readUsers();
        const matchedUser = users.find(user => user.email === email);
        if (matchedUser?.username) {
          overrides[matchedUser.username] = password;
        }
        localStorage.setItem('playmasjid_password_overrides', JSON.stringify(overrides));
      }

      setMessage('Kata laluan berjaya dikemas kini. Sila log masuk.');
      setTimeout(() => router.push('/login'), 1500);
    } catch {
      setMessage('Ralat berlaku. Cuba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="login-card">
              <div className="login-header">
                <h2>Reset Kata Laluan</h2>
              </div>
              <div className="login-body">
                {!token && (
                  <div className="alert alert-danger">
                    Token tidak sah. Sila minta pautan reset baharu.
                  </div>
                )}

                {message && (
                  <div className="alert alert-info">{message}</div>
                )}

                <form onSubmit={handleSubmit} className="login-form">
                  <div className="mb-3">
                    <label htmlFor="new-password" className="form-label">Kata Laluan Baru</label>
                    <input
                      type="password"
                      id="new-password"
                      className="form-control"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={!token || loading}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="confirm-password" className="form-label">Sahkan Kata Laluan</label>
                    <input
                      type="password"
                      id="confirm-password"
                      className="form-control"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      disabled={!token || loading}
                    />
                  </div>
                  <div className="d-grid gap-2 mb-3">
                    <button type="submit" className="btn btn-primary" disabled={!token || loading}>
                      {loading ? 'Memproses...' : 'Simpan Kata Laluan'}
                    </button>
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
